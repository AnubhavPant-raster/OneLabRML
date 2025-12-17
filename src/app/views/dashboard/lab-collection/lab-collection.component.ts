import { Component, HostBinding, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { combineLatest, debounceTime, Observable, of, startWith } from 'rxjs';
import { DateRangeFilter } from 'src/app/supporting_files/shared/enums/date-range.enum';
import { DocTypeEnum } from 'src/app/supporting_files/shared/enums/doc-type-enum';
import { TransactionCollection } from 'src/app/supporting_files/shared/enums/transaction-collection.enum';
import { DashboardDto } from 'src/app/supporting_files/shared/models/dashboard-dto';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { FilterUtil } from 'src/app/supporting_files/shared/util/filter-util';
import { mapToHttpParams, showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-lab-collection',
  templateUrl: './lab-collection.component.html',
  styleUrls: ['./lab-collection.component.scss']
})
export class LabCollectionComponent implements OnInit {

  @HostBinding('class.full-height') fullHeight = true;

  public filterUtil!: FilterUtil;
  public transactionCollections: any[] = [];

  public departments: any[] = [];
  public selectedDeptIndex = -1;   // -1 = ALL

  public loading = false;
  public docType: DocTypeEnum = DocTypeEnum.transactionCollection;


  
  public icons = [
    'icon icon-test-tube1',
    'icon icon-pending-sample',
    'icon icon-tick-circle',
    'icon icon-eye-open'
  ];

  
  private fieldMap: any = {
    receiveSample: 'receivedSamples',
    pending: 'pendingSamples',
    validateResult: 'validatedResults',
    dispatched: 'dispatchedResults'
  };

  private apiUrl = lisBaseUrl + 'getDepartmentWiseDashboardArray';

  constructor(
    public httpCoreApiService: HttpCoreApiService,
    public snackBar: MatSnackBar,
    private fb: FormBuilder,
    public translate: TranslateService
  ) {
    this.filterUtil = new FilterUtil(fb, snackBar, httpCoreApiService, true);
    this.filterUtil.setDateRangeForDashboardList();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  ngOnInit(): void {

    this.filterUtil.selectedCustomDate = DateRangeFilter.today;

    combineLatest([
      this.filterUtil.historyFilterFormGroup.valueChanges.pipe(
        startWith([]),
        debounceTime(200)
      )
    ]).subscribe(() => this.loadDashboard());

    this.loadDashboard();
  }

  

  
  private loadDashboard() {
    this.loading = true;

    const params = mapToHttpParams(
      this.filterUtil.getHistoryFiltersParams(this.filterUtil.historyFilters)
    );

    this.httpCoreApiService.getOne(
      this.apiUrl,
      (response: any[]) => {

        this.departments = response || [];

        if (this.departments.length > 0) {
          this.selectDept(-1);   
        } else {
          this.transactionCollections = this.buildEmptyCards();
        }

        this.loading = false;
      },
      err => {
        this.loading = false;
        showErrorMessage(this.snackBar, err);
        this.transactionCollections = this.buildEmptyCards();
      },
      params
    );
  }

  
  selectDept(index: number) {
    this.selectedDeptIndex = index;

    if (index === -1) {
      this.updateCardsFromAllDepartments();
      return;
    }

    const dept = this.departments[index];
    if (!dept) {
      this.transactionCollections = this.buildEmptyCards();
      return;
    }

    this.updateCardsFromDepartment(dept);
  }

  
  private updateCardsFromAllDepartments() {
    const totals: any = {
      receiveSample: 0,
      pending: 0,
      validateResult: 0,
      dispatched: 0
    };

    this.departments.forEach(d => {
      totals.receiveSample += d.receiveSample || 0;
      totals.pending += d.pending || 0;
      totals.validateResult += d.validateResult || 0;
      totals.dispatched += d.dispatched || 0;
    });

    this.updateCardsFromDepartment(totals);
  }

  
  private updateCardsFromDepartment(dept: any) {
    const cards: any[] = [];
    let i = 0;

    Object.entries(this.fieldMap).forEach(([backendKey, uiKey]) => {
      cards.push({
        name: uiKey,
        value: dept?.[backendKey] ?? 0,
        icon: this.icons[i]
      });
      i++;
    });

    this.transactionCollections = cards;
  }

  
  resetToDefaultFilters() {
    this.filterUtil.selectedCustomDateTypeIndex = 3;
    this.filterUtil.selectedCustomDate = DateRangeFilter.today;
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  
  private buildEmptyCards() {
    return [
      { name: 'receivedSamples', value: 0, icon: this.icons[0] },
      { name: 'pendingSamples', value: 0, icon: this.icons[1] },
      { name: 'validatedResults', value: 0, icon: this.icons[2] },
      { name: 'dispatchedResults', value: 0, icon: this.icons[3] }
    ];
  }
}
