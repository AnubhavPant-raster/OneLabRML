import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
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
import { DomSanitizer } from '@angular/platform-browser';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';

@Component({
  selector: 'app-summary-report',
  templateUrl: './summary-report.component.html',
  styleUrls: ['./summary-report.component.scss']
})
export class SummaryReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = [];
  private summaryReportUrl = lisBaseUrl + 'getSummaryReport';
  public exportTemplateEnum = PrintTemplateEnum.summaryReport;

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
    this.constructPaginationUrl(this.summaryReportUrl, this.onChangeFilterApply);
    this.getPageableContent('summaryReportPageableDto');
  }


  getFooterValueByColumn(columnName: string): string | number {
    const summaryReport = this.pagination?.nonPageableObj?.summaryReportTotalDto;
    if (!summaryReport) return '';
    return summaryReport[columnName as keyof typeof summaryReport] ?? '';
  }


}
