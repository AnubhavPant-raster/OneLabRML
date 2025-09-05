import { Component, HostBinding, ViewChild, OnInit, Renderer2, ChangeDetectorRef, HostListener } from '@angular/core';
import { FormBuilder, AbstractControl, NgForm, Validators, Form, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { LabSampleType } from 'src/app/supporting_files/shared/models/labSampletype';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { showErrorMessage, updateUserDetailsWithoutDate, setUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-sample-types',
  templateUrl: './sample-types.component.html',
  styleUrls: ['./sample-types.component.scss']
})
export class SampleTypesComponent extends AbstractMastersDirective implements OnInit {

  // Component essential Variables
  public sampleTypes = new LabSampleType();
  public formOnSubmit = false;
  @ViewChild('sampleTypeNgForm') sampleTypeNgForm!: NgForm;
  public matcher = new MyErrorStateMatcher();
  public sampleTypeForm!: FormGroup;

  //Essential  Objects;
  public rasterInit!: RasterInit;

  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Mat Table Variables
  public displayedColumns: string[] = ['id', 'name', 'active'];
  public dataSource = new MatTableDataSource<LabSampleType>;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;

  //SampleType Url
  public sampleTypeUrl = lisBaseUrl + 'get-sampletypes';
  public sampleTypSaveUrl = lisBaseUrl + 'add-sampletype';
  public sampleTypUpdateUrl = lisBaseUrl + 'updatesampletype';
  public sampleTypDeleteUrl = lisBaseUrl + 'labsampletype-delete';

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


  constructor(private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public errorSnackBar: MatSnackBar,
    public changeDetectorRef: ChangeDetectorRef,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, errorSnackBar, dialog);
    this.createFormGroup();

  }

  ngOnInit(): void {
    this.rasterInit = this;
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }

  public createFormGroup() {
    this.sampleTypeForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      code: ['']
    });

  }


  private setSampleTypeDetails() {
    Object.entries(this.sampleTypeForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabSampleType;
      this.sampleTypes[unknownKey] = value as never;
    });
    this.sampleTypes.name = String(this.name.value).trim();
    this.formOnSubmit = true;
  }

  onSubmit() {
    if (this.sampleTypeForm.valid) {
      this.setSampleTypeDetails();
      if (this.sampleTypes?.id) {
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
    this.coreApiService.update(this.sampleTypUpdateUrl, updateUserDetailsWithoutDate(this.sampleTypes), (updatedSampleType: LabSampleType) => {
      this.resetSampleType(updatedSampleType);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.sampleTypSaveUrl, setUserDetailsWithoutDate(this.sampleTypes), (addedSampleType: LabSampleType) => {
      this.resetSampleType(addedSampleType);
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
  public delete(sampleType: LabSampleType) {
    const reloadData = this.showDeleteAlertMessage(sampleType, 'sampleType', this.sampleTypDeleteUrl, this.rasterInit, sampleType.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(sampleType: LabSampleType) {

    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.sampleTypes = Object.assign({}, sampleType);
    this.sampleTypeForm.patchValue(this.sampleTypes);
    this.keyManager.setFirstItemActive();

  }
  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.sampleTypeForm.controls).findIndex(key => this.sampleTypeForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  initPaginator(): any {
    this.constructPaginationUrl(this.sampleTypeUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }
  /**
 * @description - Clear forms.
 */
  public clearForms() {
    this.resetForms();
    if (this.scrollRef) {
      this.renderer2.removeClass(this.scrollRef.nativeElement, 'hide-overflow');
    }
    this.sampleTypes = new LabSampleType();
    this.keyManager.setFirstItemActive();

  }
  /**
 * @description - reset forms - this is work around .reset is not working in Angular
 */
  private resetForms() {
    this.sampleTypeNgForm.resetForm();
  }

  /**
* @description - Reset container form and pageable content.
* @param container -labContainerType .
*/
  private resetSampleType(sampleType: LabSampleType) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = sampleType;
    this.resetPage();
    this.clearForms();
  }

  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(sampleType: LabSampleType, event: MatSlideToggleChange) {
    sampleType.active = event.checked;
    this.coreApiService.update(this.sampleTypUpdateUrl, updateUserDetailsWithoutDate(sampleType), (containerVal: LabSampleType) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        sampleType.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }

  public get name(): AbstractControl {
    return this.sampleTypeForm.get('name') as AbstractControl;
  }

}
