import { AfterViewInit, Component, HostBinding, OnInit, ViewChild, ChangeDetectorRef, Renderer2, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, AbstractControl, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { LabDepartment } from 'src/app/supporting_files/shared/models/labDepartment';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { RasterInit } from '../base/raster-init';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { updateUserDetailsWithoutDate, showErrorMessage, setUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatDialog } from '@angular/material/dialog';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.scss']
})
export class DepartmentsComponent extends AbstractMastersDirective implements OnInit {

  // Component essential Variables
  public formOnSubmit = false;
  @ViewChild('departmentNgForm') departmentNgForm!: NgForm;
  public matcher = new MyErrorStateMatcher();

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Essential Object Initialising.
  public department = new LabDepartment();
  public departmentForm!: FormGroup;
  public rasterInit!: RasterInit;


  //Mat Table essential declarations.
  public displayedColumns: string[] = ['id', 'name', 'forceSeparateReporting', 'active'];
  public dataSource = new MatTableDataSource<LabDepartment>;


  // Sorting Variable declaration.
  public defaultSortColumn = 'name';
  private defaultSearchColumn = 'searchText';

  //Department Url
  public departmentUrl = lisBaseUrl + 'get-departments';
  public departmentSaveUrl = lisBaseUrl + 'add-department';
  public departmentUpdateUrl = lisBaseUrl + 'updatedepartment';
  public departmentDeleteUrl = lisBaseUrl + 'labdepartment-delete';


  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public errorSnackBar: MatSnackBar,
    public matSnackBar: MatSnackBar,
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

  ngOnInit() {

  }


  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }


  private createFormGroup() {
    this.departmentForm = this.formBuilder.group({
      code: ['', [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      name: ['', [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      printOrder: ['', [Validators.required]]

    });
  }

  private setDepartmentDetails() {
    Object.entries(this.departmentForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabDepartment;
      this.department[unknownKey] = value as never;
    });
    this.department.name = String(this.name.value).trim();
    this.formOnSubmit = true;
  }
  
  public onSubmit() {
    if (this.departmentForm.valid) {
      this.setDepartmentDetails();
      if (this.department?.id) {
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
    this.coreApiService.update(this.departmentUpdateUrl, updateUserDetailsWithoutDate(this.department), (updatedContainer: LabDepartment) => {
      this.resetDepartment(updatedContainer);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }
  /**
* @description - Invoke adding device.
*/
  private save() {
    this.coreApiService.save(this.departmentSaveUrl, setUserDetailsWithoutDate(this.department), (addedContainer: LabDepartment) => {
      this.resetDepartment(addedContainer);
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
  public delete(department: LabDepartment) {
    const reloadData = this.showDeleteAlertMessage(department, 'department', this.departmentDeleteUrl, this.rasterInit, department.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(department: LabDepartment) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.department = Object.assign({}, department);
    this.departmentForm.patchValue(this.department);
    this.keyManager.setFirstItemActive();
  }

  /**
 * @description - Reset container form and pageable content.
 * @param container -labContainerType .
 */
  private resetDepartment(equipment: LabDepartment) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = equipment;
    this.resetPage();
    this.clearForms();
  }

  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.departmentForm.controls).findIndex(key => this.departmentForm.get(key)?.invalid);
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
    this.department = new LabDepartment();
    this.keyManager.setFirstItemActive();

  }
  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(department: LabDepartment, event: MatSlideToggleChange) {
    department.active = event.checked;
    this.coreApiService.update(this.departmentUpdateUrl, updateUserDetailsWithoutDate(department), (containerVal: LabDepartment) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        department.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }

  public forceSeparateClick(department: LabDepartment, event: MatSlideToggleChange) {
    department.forceSeparateReport = event.checked;
    this.coreApiService.update(this.departmentUpdateUrl, updateUserDetailsWithoutDate(department), (dept: LabDepartment) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        department.forceSeparateReport = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
 * @description - reset forms - this is work around .reset is not working in Angular
 */
  private resetForms() {
    this.departmentNgForm.resetForm();
  }

  /**
 * @description - Invoking device list during initialization.
 */
  private initPaginator() {
    this.constructPaginationUrl(this.departmentUrl);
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

  public get name(): AbstractControl {
    return this.departmentForm.get('name') as AbstractControl;
  }
  public get code(): AbstractControl {
    return this.departmentForm.get('name') as AbstractControl;
  }
  public get printOrder(): AbstractControl {
    return this.departmentForm.get('name') as AbstractControl;
  }
}
