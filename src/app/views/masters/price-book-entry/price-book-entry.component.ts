import { Component, HostBinding, ViewChild, OnInit, ChangeDetectorRef, HostListener, Renderer2 } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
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
import { values } from 'lodash';
import { MaterialPriceBook } from 'src/app/supporting_files/shared/models/price-book';

@Component({
  selector: 'app-price-book-entry',
  templateUrl: './price-book-entry.component.html',
  styleUrls: ['./price-book-entry.component.scss']
})
export class PriceBookEntryComponent extends AbstractMastersDirective implements OnInit {

  // Component essential Variables
  public priceBook = new MaterialPriceBook();
  public formOnSubmit = false;
  @ViewChild('priceBookNgForm') priceBookNgForm!: NgForm;
  public matcher = new MyErrorStateMatcher();
  public priceBookEntryForm!: FormGroup;

  //Essential  Objects
  public pageable = new Page();
  public pagination = new Pagination();
  public rasterInit!: RasterInit;

  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Mat Table Variables
  public displayedColumns: string[] = ['id', 'name', 'active'];
  public dataSource = new MatTableDataSource<MaterialPriceBook>;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;

  //pricebook Url
  public priceBookUrl = lisBaseUrl + 'get-pricebooks';
  public priceBookSaveUrl = lisBaseUrl + 'add-pricebook';
  public priceBookUpdateUrl = lisBaseUrl + 'updatepricebook';
  public priceBookDeleteUrl = lisBaseUrl + 'materialpricebook-delete';


  constructor(private formBuilder: FormBuilder,
    public changeDetectorRef: ChangeDetectorRef,
    private dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    public renderer2: Renderer2,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public errorSnackBar: MatSnackBar) {
    super(coreApiService, paginationService, errorSnackBar, dialog);
    this.createFormGroup()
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

    this.priceBookEntryForm.get('absolutePrice')?.valueChanges.subscribe((value: boolean) => {
      const control = 'additivePercent';

      if (value) {
        this.priceBookEntryForm.get(control)?.enable();
      } else {
        this.priceBookEntryForm.get(control)?.reset();
        this.priceBookEntryForm.get(control)?.disable();
      }
    });
  }


  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }


  public createFormGroup() {
    this.priceBookEntryForm = this.formBuilder.group({
      name: [null, [Validators.required]],
      absolutePrice: [false],
      additivePercent: [{ value: '', disabled: true }, [Validators.required]]
    });
  }

  private setEquipmentDetails() {
    Object.entries(this.priceBookEntryForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof MaterialPriceBook;
      this.priceBook[unknownKey] = value as never;
    });
    this.priceBook.name = String(this.priceBookName.value).trim();
    this.formOnSubmit = true;
  }

  public onSubmit() {
    if (this.priceBookEntryForm.valid) {
      this.setEquipmentDetails();
      if (this.priceBook?.id) {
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
    this.coreApiService.update(this.priceBookUpdateUrl, updateUserDetailsWithoutDate(this.priceBook), (updatedpriceBook: MaterialPriceBook) => {
      this.resetEquipment(updatedpriceBook);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.priceBookSaveUrl, setUserDetailsWithoutDate(this.priceBook), (addedPriceBook: MaterialPriceBook) => {
      this.resetEquipment(addedPriceBook);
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
  public delete(priceBook: MaterialPriceBook) {
    const reloadData = this.showDeleteAlertMessage(priceBook, 'equipment', this.priceBookDeleteUrl, this.rasterInit, priceBook.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public edit(priceBook: MaterialPriceBook) {
    this.renderer2.addClass(this.scrollRef.nativeElement, 'hide-overflow');
    this.pagination.isHighlight = false;
    this.priceBook = Object.assign({}, priceBook);
    this.priceBookEntryForm.patchValue(this.priceBook);
    this.keyManager.setFirstItemActive();
  }


  /**
   * @description - reset forms - this is work around .reset is not working in Angular
   */
  private resetForms() {
    this.priceBookNgForm.resetForm();
  }

  /**
* @description - Reset container form and pageable content.
* @param container -labContainerType .
*/
  private resetEquipment(priceBook: MaterialPriceBook) {
    this.formOnSubmit = false;
    this.pagination.lastModifiedObject = priceBook;
    this.resetPage();
    this.clearForms();
  }

  /**
   * @description - Method to focus invalid field.
   */
  private focusInvalidField() {
    const index = Object.keys(this.priceBookEntryForm.controls).findIndex(key => this.priceBookEntryForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  private initPaginator() {
    this.constructPaginationUrl(this.priceBookUrl);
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
    this.priceBook = new MaterialPriceBook();
    this.keyManager.setFirstItemActive();

  }

  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(priceBook: MaterialPriceBook, event: MatSlideToggleChange) {
    priceBook.active = event.checked;
    this.coreApiService.update(this.priceBookUpdateUrl, updateUserDetailsWithoutDate(priceBook), (priceBookVal: MaterialPriceBook) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        priceBook.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  public get priceBookName(): AbstractControl {
    return this.priceBookEntryForm.get('name') as AbstractControl;
  }

  public get percentage(): AbstractControl {
    return this.priceBookEntryForm.get('additivePercent') as AbstractControl;
  }

  public get absoluteprice(): AbstractControl {
    return this.priceBookEntryForm.get('absolutePrice') as AbstractControl;
  }

}
