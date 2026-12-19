import {
  AfterViewInit,
  Component,
  HostBinding,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { FormBuilder } from "@angular/forms";
import { AbstractMastersDirective } from "../../masters/base/abstract-masters.directive";
import { HttpCoreApiService } from "src/app/supporting_files/shared/services/common/http-core-api.service";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { PaginationService } from "src/app/supporting_files/shared/services/common/pagination.service";
import { TranslateService } from "@ngx-translate/core";
import { Observable, Subject } from "rxjs";
import { MatDialog } from "@angular/material/dialog";
import { FilterDataService } from "src/app/supporting_files/shared/services/filter-data-share.service";
import { lisBaseUrl } from "src/app/supporting_files/shared/util/constants";
import { LabDepartment } from "src/app/supporting_files/shared/models/labDepartment";
import { WardLocation } from "src/app/supporting_files/shared/models/location";
import { Page, Pagination } from "src/app/supporting_files/shared/models/page";
import { RasterInit } from "../../masters/base/raster-init";
import { MyErrorStateMatcher } from "../../masters/base/error-state-matcher";
import { LabPatient } from "src/app/supporting_files/shared/models/labpatient";
import { isRolePresent } from "src/app/supporting_files/shared/util/raster-utils";
import { RoleService } from "src/app/supporting_files/shared/services/role.service";
import { LabTest } from "src/app/supporting_files/shared/models/labTest";

@Component({
  selector: "app-result-worklist",
  templateUrl: "./result-worklist.component.html",
  styleUrls: ["./result-worklist.component.scss"],
})
export class ResultWorklistComponent
  extends AbstractMastersDirective
  implements AfterViewInit, OnInit, OnDestroy
{
  @HostBinding("class.full-height") fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = [
    "id",
    "labNo",
    "date",
    "patientInfo",
    "room/ward",
    "visitNo",
    "refBy",
    "action",
  ];
  public defaultSortColumn = "labNumber";

  public searchTypeList = [
    { key: "labNumber", value: "Lab Number" },
    { key: "MRN", value: "MRN Number" },
    { key: "patientName", value: "Patient Name" },
    { key: "sampleNumber", value: "Sample Number" },
  ];

  private pendingWorklistUrl = lisBaseUrl + "get-labpatients-by";
  public departmentUrl = lisBaseUrl + "get-departments";
  public locationUrl = lisBaseUrl + "get-wards";
  public testUrl = lisBaseUrl + "get-tests";

  public nextPageDepartment$ = new Subject<void>();
  filteredDepartmentList!: Observable<LabDepartment[]>;
  filteredLocationList!: Observable<WardLocation[]>;
  filteredTestList!: Observable<LabTest[]>;
  public nextPageLocation$ = new Subject<void>();
  public nextPageTest$ = new Subject<void>();

  constructor(
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public router: Router,
    public formBuilder: FormBuilder,
    private paginationService: PaginationService,
    private translateService: TranslateService,
    private filterDataService: FilterDataService,
    private roleService: RoleService,
  ) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder);
  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    [
      this.filterUtil.departmentControl,
      this.filterUtil.locationControl,
    ].forEach((controlName) => {
      this.setValidation(controlName);
    });
    this.filteredLocationList = this.loadEntities(
      this.filterUtil.locationControl,
      this.nextPageLocation$,
      this.locationUrl,
    );
    this.loadFilteredDepartment();
    this.filteredTestList = this.loadEntities(
      this.filterUtil.testControl,
      this.nextPageTest$,
      this.testUrl,
    );
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  onScroll(formField: string) {
    if (formField == "department") {
      this.nextPageDepartment$.next();
    } else if (formField == "location") {
      this.nextPageLocation$.next();
    } else if (formField === "test") {
      this.nextPageTest$.next();
    }
  }

  /**
   * @description - Invoking stock receipt accepted stock transfers.
   */
  private initPaginator() {
    this.constructPaginationUrl(
      this.pendingWorklistUrl,
      this.onChangeFilterApply,
    );
    this.getPageableContent();
  }

  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  displayDepartmentFn(department: LabDepartment): string {
    return department ? department.name : "";
  }

  displayLocationFn(location: WardLocation): string {
    return location ? location.name : "";
  }

  displayTestFn(test: LabTest): string {
    return test ? test.name : "";
  }

  loadFilteredDepartment() {
    const userDepartmentId = Number(localStorage.getItem("department"));

    // if departmentId = 1 → show all departments like before
    if (userDepartmentId === 1) {
      this.filteredDepartmentList = this.loadEntities(
        this.filterUtil.departmentControl,
        this.nextPageDepartment$,
        this.departmentUrl,
      );
      return;
    }

    // for other users → show only their own department
    this.filteredDepartmentList = this.loadEntities(
      this.filterUtil.departmentControl,
      this.nextPageDepartment$,
      this.departmentUrl,
    );

    this.filteredDepartmentList.subscribe((departments: any[]) => {
      if (!departments || !departments.length) {
        return;
      }

      const matchedDepartment = departments.find(
        (department: any) => department.id === userDepartmentId,
      );

      if (matchedDepartment) {
        this.filteredDepartmentList = new Observable((observer) => {
          observer.next([matchedDepartment]);
          observer.complete();
        });

        this.filterUtil.departmentControl.setValue(matchedDepartment);

        // make non-editable for non-admin users
        this.filterUtil.departmentControl.disable();
      }
    });
  }
  public openResultEntry(labPatient: LabPatient) {
    if (this.roleService.hasAnyRole(["Result entry Screen"])) {
      this.router.navigate(["worklist/pending-worklist/result-entry"], {
        state: { labPatient },
      });
    } else {
      this.showMessages(
        this.matSnackBar,
        "You don't have the rights to edit the result.",
      );
    }
  }

  ngOnDestroy(): void {
    this.paginationService.clearPageState(this.pendingWorklistUrl);
  }
}
