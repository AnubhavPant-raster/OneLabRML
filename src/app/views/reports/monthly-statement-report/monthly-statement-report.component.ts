import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { Observable, Subject } from 'rxjs';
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
  selector: 'app-monthly-statement-report',
  templateUrl: './monthly-statement-report.component.html',
  styleUrls: ['./monthly-statement-report.component.scss']
})
export class MonthlyStatementReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = ['id', 'billumber', 'uhid', 'visitDate', 'tests', 'details', 'location', 'client', 'nicTotal', 'lisTotal'];
  private monthlyReportUrl = lisBaseUrl + 'getmonthlystatement';
  filteredClientList!: Observable<Company[]>;
  public nextPageClient$ = new Subject<void>();
  public clientUrl = lisBaseUrl + 'get-clients';
  public exportTemplateEnum = PrintTemplateEnum.monthlyStatementReport;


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
    this.constructPaginationUrl(this.monthlyReportUrl, this.onChangeFilterApply);
    this.getPageableContent();
  }


  onScroll() {
    this.nextPageClient$.next();
  }


  public displayCompanyFn(company: Company): string {
    return company ? company.name : '';
  }

}
