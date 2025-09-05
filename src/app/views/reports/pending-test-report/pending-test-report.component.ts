import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { FilterDataService } from 'src/app/supporting_files/shared/services/filter-data-share.service';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { MatTableDataSource } from '@angular/material/table';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { Observable, Subject } from 'rxjs';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-pending-test-report',
  templateUrl: './pending-test-report.component.html',
  styleUrls: ['./pending-test-report.component.scss']
})
export class PendingTestReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = ['id', 'labNo', 'date', 'patientInfo', 'testName', 'departmentName'];
  private pendingTestReportUrl = lisBaseUrl + 'getpendingtest';
  filteredClientList!: Observable<Company[]>;
  public nextPageClient$ = new Subject<void>();
  public clientUrl = lisBaseUrl + 'get-clients';
  public exportTemplateEnum = PrintTemplateEnum.pendingTestReport;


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
  }


  /**
   * @description - Reset to default filters.
   */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }



  private initPaginator() {
    this.constructPaginationUrl(this.pendingTestReportUrl, this.onChangeFilterApply);
    this.getPageableContent();
  }


  onScroll() {
    this.nextPageClient$.next();
  }


  public displayCompanyFn(company: Company): string {
    return company ? company.name : '';
  }

}
