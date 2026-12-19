import { ChangeDetectorRef, Component, HostBinding, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { FormBuilder, NgForm } from '@angular/forms';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { MatDialog } from '@angular/material/dialog';
import { RasterInit } from '../../masters/base/raster-init';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { Bill } from 'src/app/supporting_files/shared/models/bill';
import { setUserDetailsWithoutDate, showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';
import { Observable, Subject } from 'rxjs';
import { WardLocation } from 'src/app/supporting_files/shared/models/location';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { BarCodeUtil } from 'src/app/supporting_files/shared/util/barcode-util';
import { LocationService } from 'src/app/supporting_files/shared/services/location.service';
import { WebsocketService } from 'src/app/supporting_files/shared/services/websocket.service';
import { HttpParams } from '@angular/common/http';
import { BillViewDialogComponent } from '../bill-view-dialog/bill-view-dialog.component';

@Component({
  selector: 'app-bill-explorer',
  templateUrl: './bill-explorer.component.html',
  styleUrls: ['./bill-explorer.component.scss']
})
export class BillExplorerComponent extends AbstractMastersDirective implements OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild('billFilterNgForm') billFilterNgForm!: NgForm;
  displayedColumns: string[] = ['id', 'billNo', 'billDate', 'patientName', 'location', 'billValue', 'paidValue', 'balance', 'discount', 'user', 'rpbNo', 'cancelled'];
  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();

  // Sorting Variable declaration.
  public defaultSortColumn = 'name';
  private defaultSearchColumn = 'searchText';
  public billUrl = lisBaseUrl + 'get-bills-by';
  public billCancelUrl = lisBaseUrl + 'updatebill';
  public receiptCreateUrl = lisBaseUrl + 'add-receipt';
  public barcodeUrl = lisBaseUrl + 'printBarcode';
  public getBillDetailsUrl = lisBaseUrl + 'getBillDetailsById';


  filteredLocationList!: Observable<WardLocation[]>;
  public nextPageLocation$ = new Subject<void>();
  filteredClientList!: Observable<Company[]>;
  public nextPageClient$ = new Subject<void>();

  public barcodeUtil!: BarCodeUtil;

  public locationUrl = lisBaseUrl + 'get-wards';
  public clientUrl = lisBaseUrl + 'get-clients';


  public searchTypeList = [
    { key: 'uhid', value: 'UHID' },
    { key: 'billNo', value: 'Bill Number' },
    { key: 'patientName', value: 'Patient Name' },
    { key: 'rpb', value: 'RPB Number' },
    // { key: 'refCompany', value: 'Ref Company' },
    // { key: 'location', value: 'Location' }
  ]

  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public errorSnackBar: MatSnackBar,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public changeDetectorRef: ChangeDetectorRef,
    public renderer2: Renderer2,
    public locationService: LocationService,
    public webSocketService: WebsocketService,
    private dialog: MatDialog) {
    super(coreApiService, paginationService, errorSnackBar, dialog, formBuilder);
    this.barcodeUtil = new BarCodeUtil(locationService, webSocketService, matSnackBar);

  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    this.changeDetectorRef.detectChanges();
    this.initPaginator();
    [this.filterUtil.clientControl, this.filterUtil.locationControl].forEach(controlName => {
      this.setValidation(controlName);
    });
    this.filteredLocationList = this.loadEntities(this.filterUtil.locationControl, this.nextPageLocation$, this.locationUrl);
    this.filteredClientList = this.loadEntities(this.filterUtil.clientControl, this.nextPageClient$, this.clientUrl);
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
  }


  onScroll(controlName: string) {
    if (controlName == 'client') {
      this.nextPageClient$.next();
    } else if (controlName == 'location') {
      this.nextPageLocation$.next();
    }
  }

  openBill(element: any) {
    const params = new HttpParams().set('billId', element.id);

    this.coreApiService.getOne(
      this.getBillDetailsUrl,
      (response: any) => {

        console.log("Bill Details API Response:", response);

        this.dialog.open(BillViewDialogComponent, {
          width: '80vw',
          maxWidth:'80vw',
          height:'80vh',
          data: response,
          panelClass:'bill-view-dialog'
        });

      },
      (error: any) => {
        console.error("Error fetching bill details:", error);
      },
      params
    );
  }




  public cancelBill(cancelBill: Bill) {
    const reloadData = this.cancelAlertMessage(JSON.parse(JSON.stringify(cancelBill)), 'Bill', this.billCancelUrl, this.rasterInit, cancelBill.number);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }


  public createReceipt(data: Bill) {
    this.coreApiService.save(this.receiptCreateUrl, setUserDetailsWithoutDate(data), (responce: any) => {
      this.showMessages(this.matSnackBar, 'Receipt Created');
      this.resetPage();
    }, (error) => {
      showErrorMessage(this.matSnackBar, error.error);
    });

  }

  public printBarCode(labPatient: any) {
    let httpParams = new HttpParams();
    httpParams = httpParams.append('billNumber', labPatient.number);

    this.coreApiService.getResponse(this.barcodeUrl, (data: any) => {
      // const byteArray = new Uint8Array(data);
      // const base64String = btoa(String.fromCharCode(...byteArray));
      this.barcodeUtil.sendPrintData(data);
    }, (error) => {
      console.error("Error fetching PRN data:", error);
    }, httpParams, 'text');
  }

  /**
* @description - Invoking device list during initialization.
*/
  private initPaginator() {
    this.constructPaginationUrl(this.billUrl, true);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }


  resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

  displayLocationFn(location: WardLocation): string {
    return location ? location.name : '';
  }

  public displayCompanyFn(company: Company): string {
    return company ? company.name : '';
  }

}
