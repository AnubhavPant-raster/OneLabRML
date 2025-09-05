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
  public dashboardDtos!: Observable<DashboardDto>;
  public transactionCollections: any = [];
  public transactionLoader = false;
  public loading = false;

  public icons = ['icon icon-test-tube1', 'icon icon-pending-sample', 'icon icon-tick-circle', 'icon icon-eye-open',
    'icon icon-advance', 'icon icon-money-back-icon', 'icon icon-bill', 'icon icon-dollar'];

  public docType: DocTypeEnum = DocTypeEnum.transactionCollection;
  private getTransactionCollectionsDtoUrl = lisBaseUrl + 'getDashboardData';


  constructor(public httpCoreApiService: HttpCoreApiService, public matSnackBar: MatSnackBar,
    private formBuilder: FormBuilder, public translateService: TranslateService) {
    this.filterUtil = new FilterUtil(formBuilder, matSnackBar, httpCoreApiService, true);

    this.filterUtil.setDateRangeForDashboardList();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  ngOnInit(): void {
    // this.getTransactionCollectionsTotal();

    this.filterUtil.selectedCustomDate = DateRangeFilter.today;

    combineLatest([
      this.filterUtil.historyFilterFormGroup.valueChanges.pipe(
        startWith([]),
        debounceTime(200)
      )
    ]).subscribe(() => {
      if (this.filterUtil.historyFilterFormGroup.valid) {
        this.getTransactionCollectionsTotal();
      }
    });


  }

  /**
   * @description - Method to get total transaction collections.
   */
  private getTransactionCollectionsTotal() {
    this.loading = true;
    this.httpCoreApiService.getOne(this.getTransactionCollectionsDtoUrl, (dashboardDtos: DashboardDto) => {
      this.dashboardDtos = of(dashboardDtos);

      var refArray: any = [];
      Object.entries(dashboardDtos).forEach(([key, value]) => {
        let iconIndex = Object.keys(TransactionCollection).indexOf(key);
        let refObject = {
          name: key,
          value: value,
          icon: this.icons[iconIndex] || null
        };
        refArray.push(refObject);
      });

      this.transactionCollections = refArray;
      this.loading = false;
    }, error => {
      this.loading = false;
      showErrorMessage(this.matSnackBar, error);
    }, mapToHttpParams(this.filterUtil.getHistoryFiltersParams(this.filterUtil.historyFilters)));
  }


  /**
  * @description - Reset to default filters.
  */
  public resetToDefaultFilters() {
    this.filterUtil.selectedCustomDateTypeIndex = 3;
    this.filterUtil.selectedCustomDate = DateRangeFilter.today;
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

}
