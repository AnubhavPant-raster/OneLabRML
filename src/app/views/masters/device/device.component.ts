import { ChangeDetectorRef, Component, HostBinding, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { MatPaginator } from '@angular/material/paginator';
import { Device } from 'src/app/supporting_files/shared/models/device';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { MatTableDataSource } from '@angular/material/table';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { MatDialog } from '@angular/material/dialog';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { DeviceType } from 'src/app/supporting_files/shared/enums/device-type.enum';
import { DeviceTypeList } from 'src/app/supporting_files/shared/util/common-list';

@Component({
  selector: 'app-device',
  templateUrl: './device.component.html',
  styleUrls: ['./device.component.scss']
})
export class DeviceComponent extends AbstractMastersDirective implements OnInit {


  // Component essential Variables
  public formOnSubmit = false;
  @ViewChild('departmentNgForm') deviceNgForm!: NgForm
  public matcher = new MyErrorStateMatcher();

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public deviceTypeEnumList = DeviceTypeList;

  //Essential Object Initialising.
  public device = new Device();
  public deviceForm!: FormGroup;
  public rasterInit!: RasterInit;

  //Mat Table essential declarations.
  public displayedColumns: string[] = ['id', 'name', 'deviceType', 'ipAddress', 'port', 'mac', 'active'];
  public dataSource = new MatTableDataSource<Device>;


  // Sorting Variable declaration.
  public defaultSortColumn = 'name';
  private defaultSearchColumn = 'searchText';

  //Department Url
  public deviceUrl = lisBaseUrl + 'get-device';
  public deviceSaveUrl = lisBaseUrl + 'add-device';
  public deviceUpdateUrl = lisBaseUrl + 'update-device';



  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public errorSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public changeDetectorRef: ChangeDetectorRef,
    public renderer2: Renderer2,
    private dialog: MatDialog) {
    super(coreApiService, paginationService, errorSnackBar, dialog)
    this.createFormGroup();
  }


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
      this.setFocusForRequiredField(index);
      keyboardEvent.preventDefault();
    }
  }


  private createFormGroup() {
    this.deviceForm = this.formBuilder.group({
      name: ['', [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      deviceType: ['', [Validators.required]],
      ipAddress: ['', [Validators.required]],
      port: ['', Validators.required],
      macAddress: ['']

    });
  }

  ngOnInit(): void {
    this.rasterInit = this;
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }


  /**
* @description - Invoking device list during initialization.
*/
  private initPaginator() {
    this.constructPaginationUrl(this.deviceUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }


  /**
 * @description - Change detect of toggle.
 * @param container - Selected container.
 * @param event - Invoked when change event.
 */
  public activeInactiveClick(device: Device, event: MatSlideToggleChange) {
    device.active = event.checked;
    this.coreApiService.update(this.deviceUpdateUrl, updateUserDetailsWithoutDate(device), (containerVal: Device) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        device.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
* @description - Clear forms.
*/
  public clearForms() {
    this.resetForms();
    if (this.scrollRef) {
      this.renderer2.removeClass(this.scrollRef.nativeElement, 'hide-overflow');
    }
    this.device = new Device();
    this.keyManager.setFirstItemActive();

  }


  public edit(device: Device) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.device = Object.assign({}, device);
    this.deviceForm.patchValue(this.device);
    this.keyManager.setFirstItemActive();
  }

  public onSubmit() {
    if (this.deviceForm.valid) {
      this.setDeviceDetails();
      if (this.device?.id) {
        this.update()
      }
      else {
        this.save()
      }
    }
    else {
      this.focusInvalidField();
    }
  }

  /**
 * @description - Invoke update container.
 */
  private update() {
    this.coreApiService.update(this.deviceUpdateUrl, updateUserDetailsWithoutDate(this.device), (updatedContainer: Device) => {
      this.resetDevice(updatedContainer);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }
  /**
* @description - Invoke adding device.
*/
  private save() {
    this.coreApiService.save(this.deviceSaveUrl, setUserDetailsWithoutDate(this.device), (addedContainer: Device) => {
      this.resetDevice(addedContainer);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }

  private setDeviceDetails() {
    Object.entries(this.deviceForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof Device;
      this.device[unknownKey] = value as never;
    });
    this.device.name = String(this.deviceName.value).trim();
    this.formOnSubmit = true;
  }

  /**
   * @description - Reset container form and pageable content.
   * @param container -labContainerType .
   */
  private resetDevice(device: Device) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = device;
    this.resetPage();
    this.clearForms();
  }

  /**
* @description - reset forms - this is work around .reset is not working in Angular
*/
  private resetForms() {
    this.deviceNgForm.resetForm();
  }

  public get deviceName(): AbstractControl {
    return this.deviceForm.get('name') as AbstractControl;
  }

  public get deviceType(): AbstractControl {
    return this.deviceForm.get('deviceType') as AbstractControl;
  }

  public get ipAddress(): AbstractControl {
    return this.deviceForm.get('ipAddress') as AbstractControl;
  }

  public get port(): AbstractControl {
    return this.deviceForm.get('port') as AbstractControl;
  }



  /**
* @description - Method to focus invalid field.
*/
  private focusInvalidField() {
    const index = Object.keys(this.deviceForm.controls).findIndex(key => this.deviceForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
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
