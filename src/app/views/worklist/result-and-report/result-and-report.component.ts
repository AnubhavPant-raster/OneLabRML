import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { Observable, Subject, Subscription } from 'rxjs';
import { WardLocation } from 'src/app/supporting_files/shared/models/location';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { FilterDataService } from 'src/app/supporting_files/shared/services/filter-data-share.service';
import { LabDepartment } from 'src/app/supporting_files/shared/models/labDepartment';
import { LabTest } from 'src/app/supporting_files/shared/models/labTest';
import { LabPatientSampleItemStatusList } from 'src/app/supporting_files/shared/util/common-list';
import { MatPaginator } from '@angular/material/paginator';
import { LabPatient } from 'src/app/supporting_files/shared/models/labpatient';
import { WebsocketService } from 'src/app/supporting_files/shared/services/websocket.service';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';
import { DomSanitizer } from '@angular/platform-browser';
import { LocationService } from 'src/app/supporting_files/shared/services/location.service';
import { BarCodeUtil } from 'src/app/supporting_files/shared/util/barcode-util';
import { HttpParams } from '@angular/common/http';


@Component({
  selector: 'app-result-and-report',
  templateUrl: './result-and-report.component.html',
  styleUrls: ['./result-and-report.component.scss']
})
export class ResultAndReportComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public onChangeFilterApply = true;
  public displayedColumns: string[] = ['id', 'date','uhid', 'labNumber', 'patient', 'test', 'department', 'location', 'status'];
  private pendingTestReportUrl = lisBaseUrl + 'getResultAndReport';
  public hideFilters!: boolean;
  public exportTemplateEnum = PrintTemplateEnum.resultAndReport;
  public locationUrl = lisBaseUrl + 'get-wards';
  public clientUrl = lisBaseUrl + 'get-clients';
  public departmentUrl = lisBaseUrl + 'get-departments';
  public testUrl = lisBaseUrl + 'get-tests';
  public barcodeUrl = lisBaseUrl + 'printBarcode';
  // public value: string = 'Testing';
  public searchTypeList = [
    { key: 'labNumber', value: 'Lab Number' },
    { key: 'uhid', value: 'UHID' },
    { key: 'patient', value: 'Patient Name' }
  ]

  public sampleItemStatusList = LabPatientSampleItemStatusList;

  filteredLocationList!: Observable<WardLocation[]>;
  public nextPageLocation$ = new Subject<void>();
  filteredClientList!: Observable<Company[]>;
  public nextPageClient$ = new Subject<void>();
  public nextPageDepartment$ = new Subject<void>();
  filteredDepartmentList!: Observable<LabDepartment[]>;
  filteredTestList!: Observable<LabTest[]>;
  public nextPageTest$ = new Subject<void>();

  private messagesSubscription!: Subscription;
  public receivedMessage!: string;
  public barcodeUtil!: BarCodeUtil;

  constructor(private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public router: Router,
    public formBuilder: FormBuilder,
    public sanitizer: DomSanitizer,
    private paginationService: PaginationService,
    private translateService: TranslateService,
    private locationService: LocationService,
    private webSocketService: WebsocketService) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder, translateService, sanitizer, true);
    this.hideFilters = true;
    this.barcodeUtil = new BarCodeUtil(locationService, webSocketService, matSnackBar);
  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    this.filterUtil.isDynamicParam = false;

    [this.filterUtil.clientControl, this.filterUtil.locationControl, this.filterUtil.departmentControl, this.filterUtil.testControl].forEach(controlName => {
      this.setValidation(controlName);
    });

    this.filteredLocationList = this.loadEntities(this.filterUtil.locationControl, this.nextPageLocation$, this.locationUrl);
    this.filteredClientList = this.loadEntities(this.filterUtil.clientControl, this.nextPageClient$, this.clientUrl);
    this.filteredDepartmentList = this.loadEntities(this.filterUtil.departmentControl, this.nextPageDepartment$, this.departmentUrl);
    this.filteredTestList = this.loadEntities(this.filterUtil.testControl, this.nextPageTest$, this.testUrl);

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
    } else if (controlName == 'department') {
      this.nextPageDepartment$.next();
    } else if (controlName == 'test') {
      this.nextPageTest$.next();
    }
  }

  public openDeltaCheck(value: LabPatient) {
    const labPatientData = value;
    this.router.navigate(["worklist/delta-check"], { state: { labPatientData } });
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

  displayDepartmentFn(department: LabDepartment): string {
    return department ? department.name : '';
  }

  public displayTestFn(test: LabTest): string {
    return test ? test.name : '';
  }


  public getsampleItemStatus(key: number) {
    return this.sampleItemStatusList[key].value;
  }


  ngOnDestroy(): void {
    this.barcodeUtil.diconnectSocket();
  }

  public printBarCode(labPatient: any) {
    let httpParams = new HttpParams();
    httpParams = httpParams.append('labNumber', labPatient.labNumber);

    this.coreApiService.getResponse(this.barcodeUrl, (data: any) => {
      // const byteArray = new Uint8Array(data);
      // const base64String = btoa(String.fromCharCode(...byteArray));
      this.barcodeUtil.sendPrintData(data);
    }, (error) => {
      console.error("Error fetching PRN data:", error);
    }, httpParams, 'text');
  }


}