import { ChangeDetectorRef, Component, HostBinding, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { LabEquipment } from 'src/app/supporting_files/shared/models/labEquipment';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { isPresentObject, setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { RasterInit } from '../base/raster-init';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatDialog } from '@angular/material/dialog';
import { Observable, catchError, debounceTime, distinctUntilChanged, filter, map, of, switchMap } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { FocusKeyManager } from '@angular/cdk/a11y';

@Component({
  selector: 'app-equipments',
  templateUrl: './equipments.component.html',
  styleUrls: ['./equipments.component.scss']
})
export class EquipmentsComponent extends AbstractMastersDirective implements OnInit {


  // Component essential Variables
  public equipment = new LabEquipment();
  public unitList: any[] = [
    { key: 0, value: 'Enable' },
    { key: 1, value: 'Disable' }
  ];
  public equipmentForm!: FormGroup;
  public formOnSubmit = false;
  @ViewChild('equipmentNgForm') equipmentNgForm!: NgForm;
  public matcher = new MyErrorStateMatcher();
  public equipmentList$: Observable<LabEquipment[]> = of([]);

  //Essential  Objects
  public pageable = new Page();
  public pagination = new Pagination();
  public rasterInit!: RasterInit;

  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Mat Table Variables
  public displayedColumns: string[] = ['id', 'name', 'active'];
  public dataSource = new MatTableDataSource<LabEquipment>;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;

  //Equipment Url
  public equipmentUrl = lisBaseUrl + 'get-equipments';
  public equipmentSaveUrl = lisBaseUrl + 'add-equipment';
  public equipmentUpdateUrl = lisBaseUrl + 'updateequipment';
  public equipmentDeleteUrl = lisBaseUrl + 'labequipment-delete';
  public equipmentSearchUrl = lisBaseUrl + 'get-equipments';


  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    private dialog: MatDialog,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public errorSnackBar: MatSnackBar, public changeDetectorRef: ChangeDetectorRef,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, errorSnackBar, dialog);
    this.createFormGroup();
    this.getEquipmentList();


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

  dateFilter = (date: Date | null): boolean => {
    const today = new Date();
    return date ? date <= today : false;
  }
  

  ngOnInit(): void {
    this.rasterInit = this;
  }

  ngAfterViewInit() {
    this.keyManager = new FocusKeyManager(this.focusValidators).withWrap();
    super.ngAfterViewInit();
    this.initPaginator();
  }

  public createFormGroup() {
    this.equipmentForm = this.formBuilder.group({
      name: [null, [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      serial: [null, []],
      manufacturerName: [null, []],
      purchaseDate: [new Date(), []],
      interfaceMode: [0, []]
    });
  }


  private getEquipmentList() {
    this.equipmentList$ = this.equipmentName.valueChanges.pipe(
      debounceTime(300), distinctUntilChanged(), filter((value) => String(value)?.trim()?.length > 1), switchMap((value) => {
        if (typeof this.equipmentName.value !== 'object' && isPresentObject(value)
          && !value.id) {
          const mapParam = new Map().set('searchText', String(this.equipmentName.value).trim());
          return this.coreApiService.searchTypedValue(this.equipmentSearchUrl, mapParam).pipe(
            map((responce) => responce?.content),
            catchError((error: HttpErrorResponse) => {
              showErrorMessage(this.matSnackBar, error);
              return of([]);
            }));
        }
        return of([]);
      }));
  }


  private setEquipmentDetails() {
    Object.entries(this.equipmentForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabEquipment;
      this.equipment[unknownKey] = value as never;
    });
    this.equipment.name = String(this.equipmentName.value).trim();
    this.formOnSubmit = true;
  }

  public onSubmit() {
    if (this.equipmentForm.valid) {
      this.setEquipmentDetails();
      if (this.equipment?.id) {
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
    this.coreApiService.update(this.equipmentUpdateUrl, updateUserDetailsWithoutDate(this.equipment), (updatedContainer: LabEquipment) => {
      this.resetEquipment(updatedContainer);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.equipmentSaveUrl, setUserDetailsWithoutDate(this.equipment), (addedContainer: LabEquipment) => {
      this.resetEquipment(addedContainer);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
* @description - Invoke delete record.
* @param device - Selected record to delete.
*/
  public delete(equipment: LabEquipment) {
    const reloadData = this.showDeleteAlertMessage(equipment, 'equipment', this.equipmentDeleteUrl, this.rasterInit, equipment.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(equipment: LabEquipment) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.equipment = Object.assign({}, equipment);
    this.equipmentForm.patchValue(this.equipment, { emitEvent: false });
    this.keyManager.setFirstItemActive();

  }


  /**
   * @description - reset forms - this is work around .reset is not working in Angular
   */
  private resetForms() {
    this.equipmentNgForm.resetForm();
  }

  /**
* @description - Reset container form and pageable content.
* @param container -labContainerType .
*/
  private resetEquipment(equipment: LabEquipment) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = equipment;
    this.resetPage();
    this.clearForms();
  }

  /**
   * @description - Method to focus invalid field.
   */
  private focusInvalidField() {
    const index = Object.keys(this.equipmentForm.controls).findIndex(key => this.equipmentForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  private initPaginator() {
    this.constructPaginationUrl(this.equipmentUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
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

  /**
 * @description - Clear forms.
 */
  public clearForms() {
    this.resetForms();
    if (this.scrollRef) {
      this.renderer2.removeClass(this.scrollRef.nativeElement, 'hide-overflow');
    }
    this.equipment = new LabEquipment();
    this.keyManager.setFirstItemActive();

  }

  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(equipment: LabEquipment, event: MatSlideToggleChange) {

    equipment.active = event.checked;
    this.coreApiService.update(this.equipmentUpdateUrl, updateUserDetailsWithoutDate(equipment), (containerVal: LabEquipment) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        equipment.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  public get equipmentName(): AbstractControl {
    return this.equipmentForm.get('name') as AbstractControl;
  }

  public get interfaceMode(): AbstractControl {
    return this.equipmentForm.get('interfaceMode') as AbstractControl;
  }

  public get serial(): AbstractControl {
    return this.equipmentForm.get('serial') as AbstractControl;
  }

  public get manufacturerName(): AbstractControl {
    return this.equipmentForm.get('manufacturerName') as AbstractControl;
  }




}
