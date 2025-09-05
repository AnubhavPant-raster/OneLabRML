import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { MatPaginator } from '@angular/material/paginator';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { FilterDataService } from 'src/app/supporting_files/shared/services/filter-data-share.service';
import { RoleService } from 'src/app/supporting_files/shared/services/role.service';
import { Bill } from 'src/app/supporting_files/shared/models/bill';

@Component({
  selector: 'app-bill-sampling',
  templateUrl: './bill-sampling.component.html',
  styleUrls: ['./bill-sampling.component.scss']
})
export class BillSamplingComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {


  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = ['id', 'billedTime', 'billNumber', 'patientInfo', 'doctor', 'action'];
  public defaultSortColumn = 'labNumber';


  public searchTypeList = [
    { key: 'bill', value: 'Bill #' }
  ]

  private pendingWorklistUrl = lisBaseUrl + 'get-bills-by';
  public departmentUrl = lisBaseUrl + 'get-departments';
  public locationUrl = lisBaseUrl + 'get-wards';


  constructor(private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public router: Router,
    public formBuilder: FormBuilder,
    private paginationService: PaginationService,
    private translateService: TranslateService,
    private filterDataService: FilterDataService,
    private roleService: RoleService) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder);

  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    this.filterUtil.searchBy.setValue(this.searchTypeList[0].key as any);
    this.filterUtil.historyFilterFormGroup.controls['isCancelled'].setValue('false');
  }

  /**
  * @description - Reset to default filters.
  */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  /**
 * @description - Invoking stock receipt accepted stock transfers.
 */
  private initPaginator() {
    this.constructPaginationUrl(this.pendingWorklistUrl, this.onChangeFilterApply);
    this.getPageableContent();
  }

  public openSamplingScreen(bill: Bill) {
    this.router.navigate(["sampling/bill-sampling/sampling"], { state: { bill } });
  }

}
