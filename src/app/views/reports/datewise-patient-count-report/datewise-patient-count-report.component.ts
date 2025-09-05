import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { RasterInit } from '../../masters/base/raster-init';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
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
  selector: 'app-datewise-patient-count-report',
  templateUrl: './datewise-patient-count-report.component.html',
  styleUrls: ['./datewise-patient-count-report.component.scss']
})
export class DatewisePatientCountReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {


  @HostBinding('class.full-height') fullHeight = true;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = ['id', 'billDate', 'startLab', 'endLab', 'patientCount', 'billAmount'];
  private dateWisePatientCountReportUrl = lisBaseUrl + 'getdatewisepatient';
  private defaultSearchColumn = 'client';
  public exportTemplateEnum = PrintTemplateEnum.dateWiseCountReport;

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
  }


  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }



  private initPaginator() {
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.constructPaginationUrl(this.dateWisePatientCountReportUrl, this.onChangeFilterApply);
    this.getPageableContent();
  }


}
