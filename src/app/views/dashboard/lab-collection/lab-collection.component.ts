import { Component, HostBinding, OnInit } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { MatSnackBar } from "@angular/material/snack-bar";
import { TranslateService } from "@ngx-translate/core";
import { debounceTime, startWith } from "rxjs";

import { DateRangeFilter } from "src/app/supporting_files/shared/enums/date-range.enum";
import { DocTypeEnum } from "src/app/supporting_files/shared/enums/doc-type-enum";
import { HttpCoreApiService } from "src/app/supporting_files/shared/services/common/http-core-api.service";
import { lisBaseUrl } from "src/app/supporting_files/shared/util/constants";
import { FilterUtil } from "src/app/supporting_files/shared/util/filter-util";
import {
  mapToHttpParams,
  showErrorMessage,
} from "src/app/supporting_files/shared/util/raster-utils";

@Component({
  selector: "app-lab-collection",
  templateUrl: "./lab-collection.component.html",
  styleUrls: ["./lab-collection.component.scss"],
})
export class LabCollectionComponent implements OnInit {
  @HostBinding("class.full-height") fullHeight = true;

  public filterUtil!: FilterUtil;
  public transactionCollections: any[] = [];

  public selectedDeptIndex = -1;

  public departments: any[] = [];
  public dashboardDepartments: any[] = [];

  public userDepartmentId: number | null = null;
  public isServiceDepartment = false;

  private readonly SERVICE_DEPARTMENT_ID = 1;

  private readonly departmentsApiUrl = lisBaseUrl + "get-departments";
  private readonly dashboardApiUrl =
    lisBaseUrl + "getDepartmentWiseDashboardArray";

  public loading = false;
  public docType: DocTypeEnum = DocTypeEnum.transactionCollection;

  public icons = [
    "icon icon-test-tube1",
    "icon icon-pending-sample",
    "icon icon-tick-circle",
    "icon icon-eye-open",
  ];

  private fieldMap: any = {
    receiveSample: "receivedSamples",
    pending: "pendingSamples",
    validateResult: "validatedResults",
    dispatched: "dispatchedResults",
  };

  constructor(
    public httpCoreApiService: HttpCoreApiService,
    public snackBar: MatSnackBar,
    private fb: FormBuilder,
    public translate: TranslateService,
  ) {
    this.filterUtil = new FilterUtil(fb, snackBar, httpCoreApiService, true);

    this.filterUtil.setDateRangeForDashboardList();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  ngOnInit(): void {
    this.filterUtil.selectedCustomDate = DateRangeFilter.today;

    const departmentValue = localStorage.getItem("department");

    this.userDepartmentId = departmentValue ? Number(departmentValue) : null;

    this.isServiceDepartment =
      this.userDepartmentId === this.SERVICE_DEPARTMENT_ID;

    // Fetch departments first. Initial dashboard loading happens
    // after the department API response.
    this.loadDepartments();

    // Subsequent filter changes reload only dashboard data.
    this.filterUtil.historyFilterFormGroup.valueChanges
      .pipe(startWith(null), debounceTime(200))
      .subscribe(() => {
        if (this.departments.length > 0) {
          this.loadDashboard();
        }
      });
  }

  // Fetch all departments from get-departments API.
  private loadDepartments(): void {
    this.loading = true;

    const departmentParams = new Map<string, string>();
    departmentParams.set("page", "0");
    departmentParams.set("size", "100");

    const params = mapToHttpParams(departmentParams);

    this.httpCoreApiService.getOne(
      this.departmentsApiUrl,
      (response: any) => {
        this.departments = response?.content || [];

        console.log("Department list:", this.departments);
        console.log("Logged-in department ID:", this.userDepartmentId);

        // Load dashboard after departments are available.
        this.loadDashboard();
      },
      (error: any) => {
        this.loading = false;
        showErrorMessage(this.snackBar, error);
      },
      params,
    );
  }

  // Fetch department-wise dashboard counts.
  private loadDashboard(): void {
    const params = mapToHttpParams(
      this.filterUtil.getHistoryFiltersParams(this.filterUtil.historyFilters),
    );

    this.loading = true;

    this.httpCoreApiService.getOne(
      this.dashboardApiUrl,
      (response: any[]) => {
        this.dashboardDepartments = response || [];

        console.log("Dashboard API response:", this.dashboardDepartments);

        if (this.isServiceDepartment) {
          // SERVICE user can view all departments.
          this.selectDept(-1);
        } else {
          // Find logged-in user's department using its ID.
          const deptIndex = this.departments.findIndex(
            (dept) => Number(dept.id) === Number(this.userDepartmentId),
          );

          if (deptIndex === -1) {
            this.selectedDeptIndex = -1;
            this.transactionCollections = this.buildEmptyCards();
            this.loading = false;
            return;
          }

          const selectedDepartment = this.departments[deptIndex];

          // Match dashboard data using department name.
          const dashboardData = this.dashboardDepartments.find(
            (item) =>
              item.department?.trim().toLowerCase() ===
              selectedDepartment.name?.trim().toLowerCase(),
          );

          this.selectedDeptIndex = deptIndex;

          if (dashboardData) {
            this.updateCardsFromDepartment(dashboardData);
          } else {
            this.transactionCollections = this.buildEmptyCards();
          }
        }

        this.loading = false;
      },
      (error: any) => {
        this.loading = false;
        showErrorMessage(this.snackBar, error);
        this.transactionCollections = this.buildEmptyCards();
      },
      params,
    );
  }

  // Select a department or ALL departments.
  selectDept(index: number): void {
    this.selectedDeptIndex = index;

    if (index === -1) {
      this.updateCardsFromAllDepartments();
      return;
    }

    const selectedDepartment = this.departments[index];

    if (!selectedDepartment) {
      this.transactionCollections = this.buildEmptyCards();
      return;
    }

    const dashboardData = this.dashboardDepartments.find(
      (item) =>
        item.department?.trim().toLowerCase() ===
        selectedDepartment.name?.trim().toLowerCase(),
    );

    if (dashboardData) {
      this.updateCardsFromDepartment(dashboardData);
    } else {
      this.transactionCollections = this.buildEmptyCards();
    }
  }

  // Calculate totals for SERVICE user.
  updateCardsFromAllDepartments(): void {
    const totals = {
      receiveSample: 0,
      pending: 0,
      validateResult: 0,
      dispatched: 0,
    };

    this.dashboardDepartments.forEach((dept) => {
      totals.receiveSample += Number(dept.receiveSample || 0);
      totals.pending += Number(dept.pending || 0);
      totals.validateResult += Number(dept.validateResult || 0);
      totals.dispatched += Number(dept.dispatched || 0);
    });

    this.updateCardsFromDepartment(totals);
  }

  // Update dashboard cards.
  private updateCardsFromDepartment(dept: any): void {
    const cards: any[] = [];
    let i = 0;

    Object.entries(this.fieldMap).forEach(([backendKey, uiKey]) => {
      cards.push({
        name: uiKey,
        value: Number(dept?.[backendKey] ?? 0),
        icon: this.icons[i],
      });

      i++;
    });

    this.transactionCollections = cards;
  }

  resetToDefaultFilters(): void {
    this.filterUtil.selectedCustomDateTypeIndex = 3;
    this.filterUtil.selectedCustomDate = DateRangeFilter.today;

    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  private buildEmptyCards(): any[] {
    return [
      { name: "receivedSamples", value: 0, icon: this.icons[0] },
      { name: "pendingSamples", value: 0, icon: this.icons[1] },
      { name: "validatedResults", value: 0, icon: this.icons[2] },
      { name: "dispatchedResults", value: 0, icon: this.icons[3] },
    ];
  }

  get visibleDepartments(): any[] {
    return this.departments.filter(
      (dept) => Number(dept.id) !== this.SERVICE_DEPARTMENT_ID,
    );
  }
}
