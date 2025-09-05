import { Component, HostBinding, ViewChild, OnInit, Renderer2, ChangeDetectorRef, HostListener } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { LabMethodology } from 'src/app/supporting_files/shared/models/labMethodology';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { MatDialog } from '@angular/material/dialog';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-methodology',
  templateUrl: './methodology.component.html',
  styleUrls: ['./methodology.component.scss']
})
export class MethodologyComponent extends AbstractMastersDirective implements OnInit {

  // Component essential Variables
  public methodology = new LabMethodology();
  public methodologyFormGroup!: FormGroup;
  public matcher = new MyErrorStateMatcher();
  public formOnSubmit = false;
  @ViewChild('methodologyNgForm') methodologyNgForm!: NgForm;

  //Essential  Objects
  public pageable = new Page();
  public pagination = new Pagination();
  public rasterInit!: RasterInit;

  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Mat Table Variables
  public displayedColumns: string[] = ['id', 'name', 'active'];
  public dataSource = new MatTableDataSource<LabMethodology>;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;

  //Methodology Url
  public methodologyUrl = lisBaseUrl + 'get-methodologies';
  public methodologySaveUrl = lisBaseUrl + 'add-methodology';
  public methodologyUpdateUrl = lisBaseUrl + 'updatemethodology';
  public methodologyDeleteUrl = lisBaseUrl + 'labmethodology-delete';


  constructor(private formBuilder: FormBuilder,
    public dialog: MatDialog,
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
    this.methodologyFormGroup = this.formBuilder.group({
      name: [null, [Validators.required]]
    });
  }

  private setMethodologyDetails() {
    Object.entries(this.methodologyFormGroup.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabMethodology;
      this.methodology[unknownKey] = value as never;
    });
    this.methodology.name = String(this.methodologyName.value).trim();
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
    this.methodology = new LabMethodology();
    this.keyManager.setFirstItemActive();
  }



  /**
* @description - Invoke delete record.
* @param device - Selected record to delete.
*/
  public delete(methodology: LabMethodology) {
    const reloadData = this.showDeleteAlertMessage(methodology, 'equipment', this.methodologyDeleteUrl, this.rasterInit, methodology.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(methodology: LabMethodology) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.methodology = Object.assign({}, methodology);
    this.methodologyFormGroup.patchValue(this.methodology);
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
  private resetEquipment(methodology: LabMethodology) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = methodology;
    this.resetPage();
    this.clearForms();
  }

  public onSubmit() {
    if (this.methodologyFormGroup.valid) {
      this.setMethodologyDetails();
      if (this.methodology?.id) {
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
    this.coreApiService.save(this.methodologySaveUrl, setUserDetailsWithoutDate(this.methodology), (addedMethodology: LabMethodology) => {
      this.resetEquipment(addedMethodology);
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
    this.coreApiService.update(this.methodologyUpdateUrl, updateUserDetailsWithoutDate(this.methodology), (updatedMethodology: LabMethodology) => {
      this.resetEquipment(updatedMethodology);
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
  public activeInactiveClick(methodology: LabMethodology, event: MatSlideToggleChange) {
    methodology.active = event.checked;
    this.coreApiService.update(this.methodologyUpdateUrl, updateUserDetailsWithoutDate(methodology), () => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        methodology.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Method to focus invalid field.
  */
  private focusInvalidField() {
    const index = Object.keys(this.methodologyFormGroup.controls).findIndex(key => this.methodologyFormGroup.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  private initPaginator() {
    this.constructPaginationUrl(this.methodologyUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }


  public get methodologyName(): AbstractControl {
    return this.methodologyFormGroup.get('name') as AbstractControl;
  }



}
