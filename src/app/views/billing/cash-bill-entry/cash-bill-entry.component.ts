import { AfterViewChecked, ChangeDetectorRef, Component, ElementRef, HostBinding, HostListener, OnDestroy, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { AbstractControl, FormBuilder, FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { MatDialog } from '@angular/material/dialog';
import { HttpParams } from '@angular/common/http';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { getDepartment, isPresent, setUserDetailsWithoutDate, showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';
import { Observable, Subject, Subscription, debounceTime, distinctUntilChanged, exhaustMap, of, scan, startWith, switchMap, takeWhile, tap } from 'rxjs';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { MyErrorStateMatcher } from '../../masters/base/error-state-matcher';
import { Doctor } from 'src/app/supporting_files/shared/models/doctor';
import { WardLocation } from 'src/app/supporting_files/shared/models/location';
import { Material } from 'src/app/supporting_files/shared/models/material';
import { Salutation } from 'src/app/supporting_files/shared/enums/salutation.enum';
import { BillItem } from 'src/app/supporting_files/shared/models/bill-item';
import { Bill } from 'src/app/supporting_files/shared/models/bill';
import { BillDetails } from 'src/app/supporting_files/shared/models/bill-details-dto';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { isPresentAndHasValue } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';
import { WebsocketService } from 'src/app/supporting_files/shared/services/websocket.service';
import { BarCodeUtil } from 'src/app/supporting_files/shared/util/barcode-util';
import { LocationService } from 'src/app/supporting_files/shared/services/location.service';
import { AlertPopupComponent } from 'src/app/supporting_files/shared/components/alert-popup/alert-popup.component';


@Component({
  selector: 'app-cash-bill-entry',
  templateUrl: './cash-bill-entry.component.html',
  styleUrls: ['./cash-bill-entry.component.scss']
})
export class CashBillEntryComponent extends AbstractMastersDirective implements OnInit, OnDestroy, AfterViewChecked {

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChildren(MatAutocompleteTrigger) autocompleteTriggers!: QueryList<MatAutocompleteTrigger>;
  public formOnSubmit = false;
  public showSpinner = false;
  public showReferenceNumber = false;

  /**
  * @description - Keyboard navigation.
  */

  @HostListener('keydown', ['$event'])
  keyDown(keyboardEvent: any) {
    if (keyboardEvent.keyCode === 18) {
      const index: number = this.focusValidators['_results'].findIndex
        ((element: any) => element.element.nativeElement.id === keyboardEvent.srcElement.id);
      const findIndex = index + 1;
      if (findIndex === this.focusValidators['_results'].length) {
        this.setFocusForRequiredField(-1);
      }
      console.log(index);
      this.setFocusForRequiredField(index);
      this.autocompleteTriggers.forEach(trigger => trigger.closePanel());
      keyboardEvent.preventDefault();
    }
  }

  //Essential Urls
  // public workOrderUrl = lisBaseUrl + 'searchworkorderbysample';
  public workOrderUrl = lisBaseUrl + 'search-workorder-by-samplenumber';
  public getClientUrl = lisBaseUrl + 'get-clients';
  public doctorurl = lisBaseUrl + 'get-doctors';
  public locationUrl = lisBaseUrl + 'get-wards';
  public materialUrl = lisBaseUrl + 'get-materials-withActive';
  public materialPriceUrl = lisBaseUrl + 'get-manual-material';
  // public billSaveUrl = lisBaseUrl + 'addbillbydata';
  public billSaveUrl = lisBaseUrl + 'add-bill-and-billitem';
  public barcodeUrl = lisBaseUrl + 'printBarcode';


  displayedColumns1: string[] = ['id', 'name', 'basicPrice', 'qty', 'value', 'action'];
  public dataSource1: BillItem[] = [];

  //WEbSocket Properties
  private messagesSubscription!: Subscription;
  public receivedMessage!: string;

  //Essential Observables
  public filteredClients$!: Observable<Company[]>;
  public filteredExemptedDoctor$!: Observable<Doctor[]>;
  public filteredHospitalDoctor$!: Observable<Doctor[]>;
  public filteredLocation$!: Observable<WardLocation[]>;
  public filteredMaterials$!: Observable<Material[]>;

  //Essential Subjects
  public nextPageClients$ = new Subject<void>();
  public nextPageLocation$ = new Subject<void>();
  public nextPageMaterial$ = new Subject<void>();
  public nextPage$: { [key: string]: Subject<void> } = {};

  //Form Controls and Form Groups
  searchValueControl = new FormControl();
  searchTypeControl = new FormControl();
  clientControl = new FormControl();
  patientDetailsFormGroup!: FormGroup;
  @ViewChild('patientInfoNgForm') patientDetailsNgForm!: NgForm;

  //Essentials Objects
  public matcher = new MyErrorStateMatcher();
  public billitem = new BillItem();
  public bill = new Bill();
  public billDetails = new BillDetails();
  public salutationList = Object.values(Salutation);
  public barcodeUtil!: BarCodeUtil;
  public ageTypesList = [
    { key: 0, value: 'YEARS' },
    { key: 1, value: 'MONTHS' },
    { key: 2, value: 'DAYS' }
  ]

  public searchTypeList = [
    { key: 0, value: 'SAMPLE NUMBER' },
    { key: 1, value: 'UHID' },
  ]

  public isClientDisable: boolean = false;
  totalItemValue: number = 0;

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
    super(coreApiService, paginationService, errorSnackBar, dialog);
    this.createPatientFormGroup();
    this.barcodeUtil = new BarCodeUtil(locationService, webSocketService, matSnackBar);
  }


  public setExemptedValidation() {
    if (this.clientControl && this.exemptedDoctor) {
      this.clientControl.valueChanges.subscribe((value: Company) => {
        if (value?.exemptedDoctor) {
          this.exemptedDoctor.setValidators([Validators.required]);
        } else {
          this.exemptedDoctor.clearValidators();
        }

        if (value?.allowReferenceNo) {
          this.allowPatientReference.enable();
          this.allowPatientReference.setValidators([Validators.required]);
        } else {
          this.allowPatientReference.disable();
          this.allowPatientReference.clearValidators();
        }
      })
    }


  }


  public createPatientFormGroup() {
    this.patientDetailsFormGroup = this.formBuilder.group({
      age: [''],
      ageType: [''],
      salutation: [''],
      patientName: ['', [Validators.required]],
      exemptedDoctor: [null],
      location: ['', [Validators.required]],
      birthDate: [''],
      sex: [''],
      paidValue: [''],
      maritalStatus: [''],
      otherDoctor: [''],
      hospitalDoctor: [''],
      phone: ['',[Validators.required,Validators.pattern(/^[0-9]{10}$/)]],
      email: [''],
      foodStyle: [''],
      lmp: [''],
      smoking: [''],
      drinking: [''],
      height: [''],
      weight: [''],
      diagnostic: [''],
      pastHistory: [''],
      address: [''],
      hisReceiptDate: [''],
      hisReceiptNumber: [''],
      hisOrderNumber: [''],
      uhid: [''],
      patientReferenceNumber: [{ value: '', disabled: true }],
      billValue: [''],
      company: [''],
      balanceValue: [''],
      closedTime: [''],
      locationInfo: [''],
      discountValue: [''],
      edited: [''],
      rpbNumber: [''],
      type: [''],
      billItemFormGroup: this.formBuilder.group({
        material: [''],
        basicPrice: [{ value: '', disabled: true }],
        qty: [{ value: '', disabled: true }],
        itemValue: [{ value: '', disabled: true }],
      })
    });
  }


  dateFilter = (date: Date | null): boolean => {
    const today = new Date();
    return date ? date <= today : false;
  }


  ngOnInit(): void {
    this.essentialLoadings();

    this.paidValue.valueChanges.subscribe(value => {
      console.log(value)
    });
  }

  ngAfterViewChecked() {
    this.changeDetectorRef.detectChanges();
  }

  ngOnDestroy() {
    this.nextPageClients$.complete();
    this.nextPageLocation$.complete();
    this.nextPageMaterial$.complete();
    for (const key in this.nextPage$) {
      if (this.nextPage$.hasOwnProperty(key)) {
        this.nextPage$[key].complete();
      }
    }
    this.barcodeUtil.diconnectSocket();
  }


  public essentialLoadings() {

    ['hospitalDoctor', 'exemptedDoctor'].forEach(controlName => {
      this.nextPage$[controlName] = new Subject<void>();
    });

    [this.hospitaldoctor, this.exemptedDoctor, this.location, this.clientControl, this.materialName].forEach(controlName => {
      this.setValidation(controlName);
    });
    this.filteredHospitalDoctor$ = this.getControlObservable('hospitalDoctor');
    this.filteredExemptedDoctor$ = this.getControlObservable('exemptedDoctor');
    this.filteredClients$ = this.loadEntities(this.clientControl, this.nextPageClients$, this.getClientUrl);
    this.filteredLocation$ = this.loadEntities(this.location, this.nextPageLocation$, this.locationUrl);
    this.filteredMaterials$ = this.loadEntities(this.materialName, this.nextPageMaterial$, this.materialUrl);
    this.searchTypeControl.setValue(0);
    this.setExemptedValidation();
    // this.clientControl.
  }

  private loadWorkOrderDetails(RPBNumber: string, client: Company): void {
    let params = new HttpParams()
      .set('sampleNumber', RPBNumber)
      .set('clientId', client.id);
    this.showSpinner = true;
    this.coreApiService.getOne(
      this.workOrderUrl,
      (data: any) => {
        if (isPresent(data.message)) {
          const dialogRef = this.dialog.open(AlertPopupComponent, {
            data: { name: 'Lab', message: data.message },
            width: '450px',
            disableClose: true
          });
          dialogRef.afterClosed().subscribe((testValue) => {
            if (testValue) {
              this.populateBillDetails(data.billDetails);
            } else {
              this.showSpinner = false;
              this.clientControl.setValue(null);
              this.searchValueControl.setValue(null);
            }
          });
        } else {
          this.populateBillDetails(data.billDetails);
        }
      },
      (error) => {
        this.showSpinner = false;
        showErrorMessage(this.matSnackBar, error.error);
      },
      params
    );
  }

  private populateBillDetails(data: any): void {
    this.bill = data.bill;
    this.patientDetailsFormGroup.patchValue(this.bill);
    this.dataSource1 = data.billItems;
    this.isClientDisable = true;
    this.calculateTotalValue();
    this.showSpinner = false;
  }


  public calculateTotalValue() {
    this.totalItemValue = 0;
    this.dataSource1.forEach((row: BillItem) => {
      this.totalItemValue += row.itemValue;
    });
    this.totalValue.setValue(this.totalItemValue);
  }

  private getControlObservable(controlName: string): Observable<any[]> {
    const formControl = this.patientDetailsFormGroup.get(controlName) as FormControl;
    return formControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof formControl.value !== 'object' || !formControl.value) {
          let currentPage = 1;
          return this.nextPage$[controlName].pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.doctorurl, currentPage, formControl.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allData: any[], newData) => allData.concat(newData), []),
          );
        }
        return of([]);
      })
    );
  }

  onScrollControl(controlName: string) {
    if (controlName == 'client') {
      this.nextPageClients$.next();
    } else if (controlName == 'location') {
      this.nextPageLocation$.next();
    } else if (controlName == 'material') {
      this.nextPageMaterial$.next();
    }
  }


  onScroll(controlName: string) {
    this.nextPage$[controlName].next();
  }

  public displayCompanyFn(company: Company): string {
    return company ? company.name : '';
  }

  public displayDoctorFn(doctor: Doctor): string {
    return doctor ? doctor.name : '';
  }

  public displaylocationFn(location: WardLocation): string {
    return location ? location.name : '';
  }

  public displayMaterialFn(material: Material): string {
    return material ? material.name : '';
  }


  onSubmit() {

    if (this.searchTypeControl.value == 1) {
      this.patientDetailsFormGroup.get('uhid')?.setValue(this.searchValueControl.value);
    }

    if (this.patientDetailsFormGroup.valid) {
      if (isPresentAndHasValue(this.dataSource1)) {
        if (this.totalItemValue == this.paidValue.value) {
          this.setBillAndBillItemDetails();
          this.save();
        } else {
          this.showMessages(this.matSnackBar, 'Total value and paid value are not the same.');
        }
      } else {
        this.showMessages(this.matSnackBar, 'Please add test');
      }
    } else {
      this.focusInvalidField();
    }
  }


  onOptionSelected(event: any): void {
    setTimeout(() => {
      this.keyManager.setActiveItem(6);
    }, 200);
  }

  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.billSaveUrl, this.billDetails, (addedBillDetails: BillDetails) => {
      this.resetBillDetails();
      this.showMessages(this.matSnackBar, 'Bill Saved Successfully');
      this.printBarCode(addedBillDetails);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }


  public resetBillDetails() {
    this.billDetails = new BillDetails();
    this.bill = new Bill();
    this.billitem = new BillItem();
    this.patientDetailsNgForm.resetForm();
    this.dataSource1 = [];
    this.searchValueControl.setValue('');
    this.clientControl.setValue('');
    this.isClientDisable = false;
    this.totalItemValue = 0;
    this.formOnSubmit = false;
    this.clientControl.removeValidators(Validators.required);
    this.searchTypeControl.removeValidators(Validators.required);
  }

  public printBarCode(billDetails: BillDetails) {
    let httpParams = new HttpParams();
    httpParams = httpParams.append('billNumber', billDetails.bill.number);
    this.coreApiService.getResponse(this.barcodeUrl, (data: any) => {
      // const byteArray = new Uint8Array(data);
      // const base64String = btoa(String.fromCharCode(...byteArray));
      this.barcodeUtil.sendPrintData(data);
    }, (error) => {
      console.error("Error fetching PRN data:", error);
    }, httpParams, 'text');
  }

  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.patientDetailsFormGroup.controls).findIndex(key => this.patientDetailsFormGroup.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  private setBillAndBillItemDetails() {
    this.formOnSubmit = true;
    Object.entries(this.patientDetailsFormGroup.value).forEach(([key, value]) => {
      const unknownKey = key as keyof Bill;
      console.log(unknownKey);
      
      this.bill[unknownKey] = value as never;
    });
    
    
    this.bill.company = this.clientControl.value;
    this.bill.billValue = this.totalItemValue;
    this.bill.department = Number(getDepartment());
    this.billDetails.bill = setUserDetailsWithoutDate(this.bill);
    this.billDetails.billItems = this.dataSource1;
    this.billDetails = JSON.parse(JSON.stringify(this.billDetails));
  }


  public addBillItems() {
    if (this.materialIsExist(this.materialName.value)) {
      if (this.materialName.value && this.clientControl.value) {
        const billItemFormGroup = this.patientDetailsFormGroup.get('billItemFormGroup');
        if (billItemFormGroup?.valid) {
          const billItemFormGroupValue = billItemFormGroup.value;
          this.getMaterialPrice(billItemFormGroupValue, this.clientControl.value);
        }
      } else {
        showErrorMessage(this.matSnackBar, 'Please Select Material');
      }
    } else {
      this.showMessages(this.matSnackBar, 'Material already exist')
      this.resetMaterial();
    }
  }


  private materialIsExist(value: Material): boolean {
    const isPresent = this.dataSource1.some((item: BillItem) => item.material.id === value.id);
    return !isPresent;
  }


  private getMaterialPrice(data: BillItem, client: Company) {
    let params: HttpParams = new HttpParams();
    params = params.append('clientId', client.id);
    params = params.append('materialId', data.material.id);
    this.coreApiService.getOne(this.materialPriceUrl, (billItem: BillItem) => {
      this.dataSource1 = [...this.dataSource1, billItem];
      this.patientDetailsFormGroup.get('billItemFormGroup')?.reset();
      // this.billitem = new BillItem();
      this.calculateTotalValue();
      this.resetMaterial();
    }, (error) => {
      showErrorMessage(this.matSnackBar, error.error);
    }, params
    )
  }


  public resetMaterial() {
    this.materialName.setValue(null, { emitEvent: true });
    this.keyManager.setActiveItem(5);
  }



  searchDetails() {
    if (this.searchTypeControl.value == 0 && this.isValidClient(this.clientControl.value) && isPresent(this.searchValueControl.value)) {
      this.loadWorkOrderDetails(this.searchValueControl.value, this.clientControl.value);
    } else if (this.searchTypeControl.value == 1) {
      console.log('search by uhid');
    } else {

    }
  }

  /**
 * @description - Validate if clientControl.value is an object
 */
  private isValidClient(client: any): boolean {
    return client && typeof client === 'object' && client !== null;
  }


  public deleteRow(materialTest: BillItem) {
    this.dataSource1 = this.dataSource1.filter((data: BillItem) => data != materialTest);
    this.calculateTotalValue();
  }


  public get hospitaldoctor(): AbstractControl {
    return this.patientDetailsFormGroup.get('hospitalDoctor') as AbstractControl;
  }

  public get otherDoctor(): AbstractControl {
    return this.patientDetailsFormGroup.get('otherDoctor') as AbstractControl;
  }

  public get exemptedDoctor(): AbstractControl {
    return this.patientDetailsFormGroup.get('exemptedDoctor') as AbstractControl;
  }

  public get location(): AbstractControl {
    return this.patientDetailsFormGroup.get('location') as AbstractControl;
  }

  public get totalValue(): AbstractControl {
    return this.patientDetailsFormGroup.get('billValue') as AbstractControl;
  }

  public get paidValue(): AbstractControl {
    return this.patientDetailsFormGroup.get('paidValue') as AbstractControl;
  }

  public get materialName(): AbstractControl {
    return this.patientDetailsFormGroup.get('billItemFormGroup.material') as AbstractControl;
  }

  public get allowPatientReference(): AbstractControl {
    return this.patientDetailsFormGroup.get('patientReferenceNumber') as AbstractControl;
  }

  /**
* @description - Set focus for required field.
* @param index - Required index to set.
*/
  private setFocusForRequiredField(index: number) {
    for (let surveyIndex = index + 1; surveyIndex < this.focusValidators['_results'].length; surveyIndex++) {
      if ((this.focusValidators['_results'][surveyIndex]['element'].nativeElement.required &&
        !this.focusValidators['_results'][surveyIndex]['element'].nativeElement.disabled) ||
        this.focusValidators['_results'][surveyIndex].inputRef) {
        this.keyManager.setActiveItem(surveyIndex);
        return;
      }
    }
  }

}
