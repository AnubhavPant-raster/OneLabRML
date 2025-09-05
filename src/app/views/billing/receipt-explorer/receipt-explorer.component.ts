import { ChangeDetectorRef, Component, HostBinding, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { FormBuilder, NgForm } from '@angular/forms';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../../masters/base/raster-init';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { MatDialog } from '@angular/material/dialog';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';
import { TranslateService } from '@ngx-translate/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Observable, Subject } from 'rxjs';
import { WardLocation } from 'src/app/supporting_files/shared/models/location';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { LocationService } from 'src/app/supporting_files/shared/services/location.service';
import { BarCodeUtil } from 'src/app/supporting_files/shared/util/barcode-util';
import { WebsocketService } from 'src/app/supporting_files/shared/services/websocket.service';

@Component({
  selector: 'app-receipt-explorer',
  templateUrl: './receipt-explorer.component.html',
  styleUrls: ['./receipt-explorer.component.scss']
})
export class ReceiptExplorerComponent extends AbstractMastersDirective implements OnInit, OnDestroy {

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild('receiptFilterNgForm') receiptFilterNgForm!: NgForm;
  displayedColumns: string[] = ['id', 'receiptNo', 'createdDate', 'hisReceiptNo', 'hisReceiptDate', 'patient', 'billNo', 'company', 'location', 'user', 'amount', 'cancelled'];

  public rasterInit!: RasterInit;
  public matcher = new MyErrorStateMatcher();
  public printTemplateEnum = PrintTemplateEnum.receipt;

  // Sorting Variable declaration.
  public defaultSortColumn = 'name';
  private defaultSearchColumn = 'searchText';
  public receiptUrl = lisBaseUrl + 'get-receipts-by';
  public billCancelUrl = lisBaseUrl + 'updatebill';
  public receiptCreateUrl = lisBaseUrl + 'add-receipt';

  filteredLocationList!: Observable<WardLocation[]>;
  public nextPageLocation$ = new Subject<void>();
  filteredClientList!: Observable<Company[]>;
  public nextPageClient$ = new Subject<void>();

  public locationUrl = lisBaseUrl + 'get-wards';
  public clientUrl = lisBaseUrl + 'get-clients';


  public searchTypeList = [
    { key: 'receiptNo', value: 'Receipt Number' },
    { key: 'patientName', value: 'Patient Name' },
    // { key: 'client', value: 'Company' }
  ]

  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public errorSnackBar: MatSnackBar,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public changeDetectorRef: ChangeDetectorRef,
    private locationService: LocationService,
    private translateService: TranslateService,
    private sanitizer: DomSanitizer,
    private webSocketService: WebsocketService,
    public renderer2: Renderer2,
    private dialog: MatDialog) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder, translateService, sanitizer, true);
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


  /**
* @description - Invoking device list during initialization.
*/
  private initPaginator() {
    this.constructPaginationUrl(this.receiptUrl, true);
    // this.pagination.searchColumn = this.defaultSearchColumn;
    // this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }

  onScroll(controlName: string) {
    if (controlName == 'client') {
      this.nextPageClient$.next();
    } else if (controlName == 'location') {
      this.nextPageLocation$.next();
    }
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
