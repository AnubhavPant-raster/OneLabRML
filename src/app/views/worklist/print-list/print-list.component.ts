import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { MatPaginator } from '@angular/material/paginator';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { MatTableDataSource } from '@angular/material/table';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';
import { DomSanitizer } from '@angular/platform-browser';
import { LocationService } from 'src/app/supporting_files/shared/services/location.service';

@Component({
  selector: 'app-print-list',
  templateUrl: './print-list.component.html',
  styleUrls: ['./print-list.component.scss']
})
export class PrintListComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {


  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public printTemplateEnum = PrintTemplateEnum.labReport;
  public displayedColumns: string[] = ['id', 'labNo', 'date', 'patientInfo', 'billNumber', 'room/ward', 'visitNo', 'refBy', 'action'];
  public defaultSortColumn = 'labNumber';

  public searchTypeList = [
    { key: 'labNumber', value: 'Lab Number' },
    { key: 'patientName', value: 'Patient Name' },
    { key: 'uhid', value: 'UHID' },
    { key: 'rpb', value: 'RPB' },
  ]

  public dataSource = new MatTableDataSource;

  private confirmWorkListUrl = lisBaseUrl + 'get-labpatients-by-PrintList';


  constructor(private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public router: Router,
    public formBuilder: FormBuilder,
    private sanitizer: DomSanitizer,
    private paginationService: PaginationService,
    private locationService: LocationService,
    private translateService: TranslateService) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder, translateService, sanitizer, true);
    // this.printUtil = new PrintUtil(coreApiService, matSnackBar, sanitizer, translateService, dialog);

  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
  }


  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  onSubmit() {

  }


  /**
 * @description - Invoking stock receipt accepted stock transfers.
 */
  private initPaginator() {
    this.constructPaginationUrl(this.confirmWorkListUrl, true);
    this.getPageableContent();
  }


  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

}
