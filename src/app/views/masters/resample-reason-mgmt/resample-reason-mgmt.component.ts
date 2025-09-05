import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { LabResampleReason } from 'src/app/supporting_files/shared/models/labResampleReason';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { MatDialog } from '@angular/material/dialog';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-resample-reason-mgmt',
  templateUrl: './resample-reason-mgmt.component.html',
  styleUrls: ['./resample-reason-mgmt.component.scss']
})
export class ResampleReasonMgmtComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  public resampleReason = new LabResampleReason();
  public resampleReasonForm!: FormGroup;
  public formOnSubmit = false;
  @ViewChild('resampleReasonNgForm') equipmentNgForm!: NgForm;
  public matcher = new MyErrorStateMatcher();

  //Essential  Objects
  public rasterInit!: RasterInit;

  //Methodology Url
  public resampleReasonUrl = lisBaseUrl + 'get-resamples';
  public resampleReasonSaveUrl = lisBaseUrl + 'add-resample';
  public resampleReasonUpdateUrl = lisBaseUrl + 'updateresamplereason';
  public resampleReasonDeleteUrl = lisBaseUrl + 'labresamplereason-delete';


  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Mat Table Variables
  public displayedColumns: string[] = ['id', 'name', 'active'];
  public dataSource = new MatTableDataSource<LabResampleReason>;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'description';
  public isActive = false;

  constructor(private formBuilder: FormBuilder,
    public renderer2: Renderer2,
    private dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    public changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public errorSnackBar: MatSnackBar) {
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
    this.resampleReasonForm = this.formBuilder.group({
      description: [null, [Validators.required]]
    });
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

  private setResampleReasonDetails() {
    Object.entries(this.resampleReasonForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabResampleReason;
      this.resampleReason[unknownKey] = value as never;
    });
    this.resampleReason.description = String(this.description.value).trim();
    this.formOnSubmit = true;
  }

  public onSubmit() {
    if (this.resampleReasonForm.valid) {
      this.setResampleReasonDetails();
      if (this.resampleReason?.id) {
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
    this.coreApiService.save(this.resampleReasonSaveUrl, setUserDetailsWithoutDate(this.resampleReason), (addedResampleReason: LabResampleReason) => {
      this.resetEquipment(addedResampleReason);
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
    this.coreApiService.update(this.resampleReasonUpdateUrl, updateUserDetailsWithoutDate(this.resampleReason), (updatedResampleReason: LabResampleReason) => {
      this.resetEquipment(updatedResampleReason);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
* @description - Invoke delete record.
* @param device - Selected record to delete.
*/
  public delete(resampleReason: LabResampleReason) {
    const reloadData = this.showDeleteAlertMessage(resampleReason, 'ResampleReason', this.resampleReasonDeleteUrl, this.rasterInit, resampleReason.description);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(resampleReason: LabResampleReason) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.resampleReason = Object.assign({}, resampleReason);
    this.resampleReasonForm.patchValue(this.resampleReason);
    this.keyManager.setFirstItemActive();
  }

  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(resampleReason: LabResampleReason, event: MatSlideToggleChange) {
    resampleReason.active = event.checked;
    this.coreApiService.update(this.resampleReasonUpdateUrl, updateUserDetailsWithoutDate(resampleReason), () => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        resampleReason.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.resampleReasonForm.controls).findIndex(key => this.resampleReasonForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  /**
  * @description - Reset container form and pageable content.
  * @param container -labContainerType .
  */
  private resetEquipment(resampleReason: LabResampleReason) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = resampleReason;
    this.resetPage();
    this.clearForms();
  }


  /**
 * @description - Clear forms.
 */
  public clearForms() {
    this.resetForms();
    if (this.scrollRef) {
      this.renderer2.removeClass(this.scrollRef.nativeElement, 'hide-overflow');
    }
    this.resampleReason = new LabResampleReason();
    this.keyManager.setFirstItemActive();

  }

  /**
 * @description - reset forms - this is work around .reset is not working in Angular
 */
  private resetForms() {
    this.equipmentNgForm.resetForm();
  }



  private initPaginator() {
    this.constructPaginationUrl(this.resampleReasonUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }



  public get description(): AbstractControl {
    return this.resampleReasonForm.get('description') as AbstractControl;
  }

}
