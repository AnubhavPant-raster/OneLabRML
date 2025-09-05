import { AfterViewInit, Component, HostBinding, OnInit, ViewChild, Renderer2, ChangeDetectorRef, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators, AbstractControl } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { LabMicroBiologyDrug } from 'src/app/supporting_files/shared/models/lab-microbiology-drug';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { MatDialog } from '@angular/material/dialog';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';
import { showErrorMessage, updateUserDetailsWithoutDate, setUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-antibiotic-management',
  templateUrl: './antibiotic-management.component.html',
  styleUrls: ['./antibiotic-management.component.scss']
})
export class AntibioticManagementComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {


  //Essential Object Initialising.
  public rasterInit!: RasterInit;
  public microBiologyDrug = new LabMicroBiologyDrug();
  public antibioticForm!: FormGroup;
  public formOnSubmit = false;
  @ViewChild('antibioticNgForm') antibioticNgForm!: NgForm;
  public matcher = new MyErrorStateMatcher();

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;


  //Mat Table Essential Components 
  public displayedColumns: string[] = ['id', 'name', 'manuallyCreated', 'active'];
  public dataSource = new MatTableDataSource<LabMicroBiologyDrug>;


  // Sorting Variable declaration.
  public defaultSortColumn = 'name';

  //Department Url
  public microBiologyDrugUrl = lisBaseUrl + 'get-antibiotic';
  public microBiologyDrugSaveUrl = lisBaseUrl + 'add-antibiotic';
  public microBiologyDrugUpdateUrl = lisBaseUrl + 'update-antibiotic';
  public microBiologyDrugDeleteUrl = lisBaseUrl + 'labmicrobiologydrug-delete';

  private defaultSearchColumn = 'searchText';


  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public errorSnackBar: MatSnackBar,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    private dialog: MatDialog,
    public changeDetectorRef: ChangeDetectorRef,
    public renderer2: Renderer2) {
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

  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  public createFormGroup() {
    this.antibioticForm = this.formBuilder.group({
      name: ['', [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      machineCode: ['']
    });
  }

  private setEquipmentDetails() {
    Object.entries(this.antibioticForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabMicroBiologyDrug;
      this.microBiologyDrug[unknownKey] = value as never;
    });
    this.microBiologyDrug.name = String(this.name.value).trim();
    this.formOnSubmit = true;
  }
  public onSubmit() {
    if (this.antibioticForm.valid) {
      this.setEquipmentDetails();
      if (this.microBiologyDrug?.id) {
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
    this.coreApiService.update(this.microBiologyDrugUpdateUrl, updateUserDetailsWithoutDate(this.microBiologyDrug), (updatedDrug: LabMicroBiologyDrug) => {
      this.resetMicroBiologyDrug(updatedDrug);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }
  /**
* @description - Invoke adding device.
*/
  private save() {
    this.microBiologyDrug.manuallyCreated = true;
    this.coreApiService.save(this.microBiologyDrugSaveUrl, setUserDetailsWithoutDate(this.microBiologyDrug), (addedDrug: LabMicroBiologyDrug) => {
      this.resetMicroBiologyDrug(addedDrug);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); 
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
* @description - Invoke delete record.
* @param device - Selected record to delete.
*/
  public delete(antibiotic: LabMicroBiologyDrug) {
    const reloadData = this.showDeleteAlertMessage(antibiotic, 'antibiotic', this.microBiologyDrugDeleteUrl, this.rasterInit, antibiotic.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(antibiotic: LabMicroBiologyDrug) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.microBiologyDrug = Object.assign({}, antibiotic);
    this.antibioticForm.patchValue(this.microBiologyDrug);
    this.keyManager.setFirstItemActive();

  }

  /**
   * @description - reset forms - this is work around .reset is not working in Angular
   */
  private resetForms() {
    this.antibioticNgForm.resetForm();
  }


  /**
* @description - Reset container form and pageable content.
* @param container -labContainerType .
*/
  private resetMicroBiologyDrug(antibiotic: LabMicroBiologyDrug) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = antibiotic;
    this.resetPage();
    this.clearForms();
  }
  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.antibioticForm.controls).findIndex(key => this.antibioticForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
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
    this.microBiologyDrug = new LabMicroBiologyDrug();
    this.keyManager.setFirstItemActive();

  }

  public activeInactiveClick(antibiotic: LabMicroBiologyDrug, event: MatSlideToggleChange) {
    antibiotic.active = event.checked;
    this.coreApiService.update(this.microBiologyDrugUpdateUrl, updateUserDetailsWithoutDate(antibiotic), (containerVal: LabMicroBiologyDrug) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        antibiotic.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }
  public manuallyCreateClick(antibiotic: LabMicroBiologyDrug, event: MatSlideToggleChange) {
    antibiotic.manuallyCreated = event.checked;
    this.coreApiService.update(this.microBiologyDrugUpdateUrl, updateUserDetailsWithoutDate(antibiotic), (dept: LabMicroBiologyDrug) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        antibiotic.manuallyCreated = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
* @description - Invoking device list during initialization.
*/
  private initPaginator() {
    this.constructPaginationUrl(this.microBiologyDrugUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }

  public get name(): AbstractControl {
    return this.antibioticForm.get('name') as AbstractControl;
  }
  public get machineCode(): AbstractControl {
    return this.antibioticForm.get('machineCode') as AbstractControl;
  }

}
