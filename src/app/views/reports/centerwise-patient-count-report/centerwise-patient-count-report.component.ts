import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { RasterInit } from '../../masters/base/raster-init';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { FilterDataService } from 'src/app/supporting_files/shared/services/filter-data-share.service';
import { Observable, Subject } from 'rxjs';
import { WardLocation } from 'src/app/supporting_files/shared/models/location';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { DomSanitizer } from '@angular/platform-browser';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';

@Component({
  selector: 'app-centerwise-patient-count-report',
  templateUrl: './centerwise-patient-count-report.component.html',
  styleUrls: ['./centerwise-patient-count-report.component.scss']
})
export class CenterwisePatientCountReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = ['id', 'patientId', 'billNumber', 'visitDate', 'referenceNumber', 'testName', 'totalBill', 'receivedAmount', 'balanceAmount'];
  private pendingTestReportUrl = lisBaseUrl + 'getcentrewisecollection';
  public exportTemplateEnum = PrintTemplateEnum.centerWiseCountReport;

  public locationUrl = lisBaseUrl + 'get-wards';
  public clientUrl = lisBaseUrl + 'get-clients';

  filteredLocationList!: Observable<WardLocation[]>;
  public nextPageLocation$ = new Subject<void>();
  filteredClientList!: Observable<Company[]>;
  public nextPageClient$ = new Subject<void>();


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

    [this.filterUtil.clientControl, this.filterUtil.locationControl].forEach(controlName => {
      this.setValidation(controlName);
    });
    this.filteredLocationList = this.loadEntities(this.filterUtil.locationControl, this.nextPageLocation$, this.locationUrl);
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


  onScroll(controlName: string) {
    if (controlName == 'client') {
      this.nextPageClient$.next();
    } else if (controlName == 'location') {
      this.nextPageLocation$.next();
    }
  }


  private initPaginator() {
    this.constructPaginationUrl(this.pendingTestReportUrl, this.onChangeFilterApply);
    this.getPageableContent();
  }



  displayLocationFn(location: WardLocation): string {
    return location ? location.name : '';
  }

  public displayCompanyFn(company: Company): string {
    return company ? company.name : '';
  }

}
