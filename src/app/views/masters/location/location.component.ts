import { ChangeDetectorRef, Component, HostBinding, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { WardLocation } from 'src/app/supporting_files/shared/models/location';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { MatTableDataSource } from '@angular/material/table';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MatDialog } from '@angular/material/dialog';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { MatPaginator } from '@angular/material/paginator';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.scss']
})
export class LocationComponent extends AbstractMastersDirective implements OnInit {


  // Component essential Variables
  public location = new WardLocation();
  public locationFormGroup!: FormGroup;
  public matcher = new MyErrorStateMatcher();
  public formOnSubmit = false;
  @ViewChild('locationNgForm') methodologyNgForm!: NgForm;



  //Essential  Objects
  public pageable = new Page();
  public pagination = new Pagination();
  public rasterInit!: RasterInit;

  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Mat Table Variables
  public displayedColumns: string[] = ['id', 'name', 'active'];
  public dataSource = new MatTableDataSource<WardLocation>;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;

  //Methodology Url
  public locationUrl = lisBaseUrl + 'get-wards';
  public locationSaveUrl = lisBaseUrl + 'add-wards';
  public locationUpdateUrl = lisBaseUrl + 'update-wards';
  public locationDeleteUrl = lisBaseUrl + 'labmethodology-delete';


  constructor(private formBuilder: FormBuilder,
    public dialog: MatDialog,
    private sanitizer: DomSanitizer,
    private coreApiService: HttpCoreApiService,
    public changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public renderer2: Renderer2,
    public errorSnackBar: MatSnackBar) {
    super(coreApiService, paginationService, errorSnackBar, dialog);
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

  ngOnInit(): void {
    this.rasterInit = this;
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  public createFormGroup() {
    this.locationFormGroup = this.formBuilder.group({
      name: [null, [Validators.required]]
    });
  }

  private setMethodologyDetails() {
    Object.entries(this.locationFormGroup.value).forEach(([key, value]) => {
      const unknownKey = key as keyof WardLocation;
      this.location[unknownKey] = value as never;
    });
    this.location.name = String(this.locationName.value).trim();
    this.formOnSubmit = true;
  }

  /**
* @description - Clear forms.
*/
  public clearForms() {
    this.resetForms();
    if (this.scrollRef) {
      this.renderer2.removeClass(this.scrollRef.nativeElement, 'hide-overflow');
    }
    this.location = new WardLocation();
    this.keyManager.setFirstItemActive();
  }



  /**
* @description - Invoke delete record.
* @param device - Selected record to delete.
*/
  public delete(location: WardLocation) {
    const reloadData = this.showDeleteAlertMessage(location, 'location', this.locationDeleteUrl, this.rasterInit, location.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(location: WardLocation) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.location = Object.assign({}, location);
    this.locationFormGroup.patchValue(this.location);
    this.keyManager.setFirstItemActive();
  }


  /**
   * @description - reset forms - this is work around .reset is not working in Angular
   */
  private resetForms() {
    this.methodologyNgForm.resetForm();
  }

  /**
* @description - Reset container form and pageable content.
* @param container -labContainerType .
*/
  private resetLocation(location: WardLocation) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = location;
    this.resetPage();
    this.clearForms();
  }

  public onSubmit() {
    if (this.locationFormGroup.valid) {
      this.setMethodologyDetails();
      if (this.location?.id) {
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
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.locationSaveUrl, setUserDetailsWithoutDate(this.location), (addedLocation: WardLocation) => {
      this.resetLocation(addedLocation);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Invoke update container.
  */
  private update() {
    this.coreApiService.update(this.locationUpdateUrl, updateUserDetailsWithoutDate(this.location), (updatedLocation: WardLocation) => {
      this.resetLocation(updatedLocation);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Change detect of toggle.
  * @param container - Selected container.
  * @param event - Invoked when change event.
  */
  public activeInactiveClick(location: WardLocation, event: MatSlideToggleChange) {
    location.active = event.checked;
    this.coreApiService.update(this.locationUpdateUrl, updateUserDetailsWithoutDate(location), () => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        location.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Method to focus invalid field.
  */
  private focusInvalidField() {
    const index = Object.keys(this.locationFormGroup.controls).findIndex(key => this.locationFormGroup.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  private initPaginator() {
    this.constructPaginationUrl(this.locationUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }


  public get locationName(): AbstractControl {
    return this.locationFormGroup.get('name') as AbstractControl;
  }


}
