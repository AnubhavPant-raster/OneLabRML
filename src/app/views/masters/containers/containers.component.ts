import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostBinding, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { LabContainerType } from 'src/app/supporting_files/shared/models/labContainer';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';
import { MyErrorStateMatcher } from '../base/error-state-matcher';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { RasterInit } from '../base/raster-init';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-containers',
  templateUrl: './containers.component.html',
  styleUrls: ['./containers.component.scss']
})
export class ContainersComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {


  //Essential Object Initialising.
  public container = new LabContainerType();
  public capacityList: any = ['ml', 'kg']
  public containerForm!: FormGroup;
  public formOnSubmit = false;
  public imageFile!: any;
  public matcher = new MyErrorStateMatcher();
  @ViewChild('containerNgForm') containerNgForm!: NgForm;

  //Essentials for Mat table
  public displayedColumns: string[] = ['id', 'name', 'active'];
  public dataSource = new MatTableDataSource<LabContainerType>;


  //Essential Declarations
  imageSrc: string = '';

  // Reference variable for RasterInit Interface.
  public rasterInit!: RasterInit;

  //Essential Css Declarations
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @HostBinding('class.full-height') fullHeight = true;



  // Sorting Variable declaration.
  public defaultSortColumn = 'name';

  //Department Url
  public containerUrl = lisBaseUrl + 'get-containers';
  private defaultSearchColumn = 'searchText';
  public containerSaveUrl = lisBaseUrl + 'add-containers';
  public containerUpdateUrl = lisBaseUrl + 'updatecontainer';
  public containerDeleteUrl = lisBaseUrl + 'labcontainer-delete';


  constructor(private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public errorSnackBar: MatSnackBar,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public changeDetectorRef: ChangeDetectorRef,
    private dialog: MatDialog,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, errorSnackBar, dialog
    )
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

  ngOnInit(): void {
    this.rasterInit = this;
  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }


  public createFormGroup() {
    this.containerForm = this.formBuilder.group({
      name: [null, [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      capacity: [null, [Validators.required]],
      units: ['ml', [Validators.required]],
      drawOrder: [null, [Validators.required]],
      containerImage: [null]
    });
  }

  private setContainerDetails() {
    Object.entries(this.containerForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabContainerType;
      this.container[unknownKey] = value as never;
    });
    this.container.name = String(this.containerName.value).trim();

    if (this.imageSrc != '' || this.imageFile != null) {
      const base64Data = this.imageSrc.split(',')[1];
      const binaryString = atob(base64Data);
      const byteArray = new Uint8Array(binaryString.length);

      for (let i = 0; i < binaryString.length; i++) {
        byteArray[i] = binaryString.charCodeAt(i);
      }
      const numericArray = Array.from(byteArray);
      this.container.containerImage = numericArray;
    } else {
      this.container.containerImage = []
    }
    this.formOnSubmit = true;
  }


  public onSubmit() {
    if (this.containerForm.valid) {
      this.setContainerDetails();
      if (this.container?.id) {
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


  onFileChange(event: any): void {
    this.imageFile = event.target.files[0];
    const allowedExtensions = ['jpeg', 'jpg', 'png'];
    const fileExtension = this.imageFile.name.split('.').pop()?.toLowerCase();

    if (fileExtension && allowedExtensions.includes(fileExtension)) {

      this.containerForm.patchValue({
        containerImage: this.imageFile
      });
      this.containerForm.get('containerImage')!.updateValueAndValidity();

      // Display image preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imageSrc = reader.result as string;
      };
      reader.readAsDataURL(this.imageFile);
    }
  }


  /**
  * @description - Invoking container list during initialization.
  */
  private initPaginator() {
    this.constructPaginationUrl(this.containerUrl);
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
 * @description - Change detect of toggle.
 * @param container - Selected container.
 * @param event - Invoked when change event.
 */
  public activeInactiveClick(container: LabContainerType, event: MatSlideToggleChange) {
    container.active = event.checked;
    this.coreApiService.update(this.containerUpdateUrl, updateUserDetailsWithoutDate(container), (containerVal: LabContainerType) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        container.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Method calls on edit button clicked.
  * @param device - Selected record to edit.
  */
  public edit(container: LabContainerType) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.container = Object.assign({}, container);

    if (this.container.containerImage != null &&
      this.container.containerImage.length > 0) {
      this.imageSrc = 'data:image/png;base64,' + this.container.containerImage;
      console.log(this.imageSrc);
    }
    this.containerForm.patchValue(this.container);
    this.keyManager.setFirstItemActive();
  }

  /**
  * @description - Reset container form and pageable content.
  * @param container -labContainerType .
  */
  private resetContainer(container: LabContainerType) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = container;
    this.resetPage();
    this.clearForms();
  }

  public clearImageField() {
    this.imageSrc = '';
    this.imageFile = null
    this.containerForm.patchValue({
      containerImage: ''
    });

    this.containerForm.get('containerImage')!.updateValueAndValidity();
    // Clear the input file value manually
    const fileInput = document.getElementById('file') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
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
    this.container = new LabContainerType();
    this.keyManager.setFirstItemActive();
    this.clearImageField();
  }

  /**
  * @description - Invoke update container.
  */
  private update() {
    this.coreApiService.update(this.containerUpdateUrl, updateUserDetailsWithoutDate(this.container), (updatedContainer: LabContainerType) => {
      this.resetContainer(updatedContainer);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.containerSaveUrl, setUserDetailsWithoutDate(this.container), (addedContainer: LabContainerType) => {
      this.resetContainer(addedContainer);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Emitted value in the validation.
  */
  public emittedValue() {
    // this.deviceNgForm.ngSubmit.emit(false);
  }

  /**
 * @description - Invoke delete record.
 * @param device - Selected record to delete.
 */
  public delete(container: LabContainerType) {
    const reloadData = this.showDeleteAlertMessage(container, 'container', this.containerDeleteUrl, this.rasterInit, container.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  /**
  * @description - reset forms - this is work around .reset is not working in Angular
  */
  private resetForms() {
    this.containerNgForm.resetForm();
  }

  /**
   * @description - Method to focus invalid field.
   */
  private focusInvalidField() {
    const index = Object.keys(this.containerForm.controls).findIndex(key => this.containerForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  public get containerName(): AbstractControl {
    return this.containerForm.get('name') as AbstractControl;
  }

  public get containerCapacity(): AbstractControl {
    return this.containerForm.get('capacity') as AbstractControl;
  }

  public get containerDrawOrder(): AbstractControl {
    return this.containerForm.get('drawOrder') as AbstractControl;
  }

  public get containerUnit(): AbstractControl {
    return this.containerForm.get('units') as AbstractControl;
  }



}