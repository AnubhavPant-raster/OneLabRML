import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { filter, map, Observable, Subject, Subscription } from 'rxjs';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { FilterDataService } from 'src/app/supporting_files/shared/services/filter-data-share.service';
import { DomSanitizer } from '@angular/platform-browser';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';

@Component({
  selector: 'app-testwise-count-report',
  templateUrl: './testwise-count-report.component.html',
  styleUrls: ['./testwise-count-report.component.scss']
})
export class TestwiseCountReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = [];
  private testwiseReportUrl = lisBaseUrl + 'getTestWiseCountReport';
  filteredClientList!: Observable<Company[]>;
  public nextPageClient$ = new Subject<void>();
  public clientUrl = lisBaseUrl + 'get-clients';
  public exportTemplateEnum = PrintTemplateEnum.testWiseCountReport;

  constructor(private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public formBuilder: FormBuilder,
    private paginationService: PaginationService,
    public sanitizer: DomSanitizer,
    private translateService: TranslateService) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder, translateService, sanitizer, true);

  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    [this.filterUtil.clientControl].forEach(controlName => {
      this.setValidation(controlName);
    });
    this.filteredClientList = this.loadEntities(this.filterUtil.clientControl, this.nextPageClient$, this.clientUrl);
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();

    this.pagination.dataList$.subscribe((data: any[]) => {
      if (data && data.length > 0) {
        this.displayedColumns = ['id', ...Object.keys(data[0])];
      }
    });
  }


  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }



  private initPaginator() {
    this.constructPaginationUrl(this.testwiseReportUrl, this.onChangeFilterApply);
    this.getPageableContent('testwiseReportPageableDto');
  }


  onScroll() {
    this.nextPageClient$.next();
  }


  public displayCompanyFn(company: Company): string {
    return company ? company.name : '';
  }

  ngOnDestroy(): void {

  }


  getFooterValueByColumn(columnName: string): string | number {
    const summaryReport = this.pagination?.nonPageableObj?.testwiseReportTotalDto;
    if (!summaryReport) return '';
    return summaryReport[columnName as keyof typeof summaryReport] ?? '';
  }



}
