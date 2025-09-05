import { ChangeDetectorRef, Component, Inject, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';
import { Material } from 'src/app/supporting_files/shared/models/material';
import { isPresentStringType, setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { lisBaseUrl, minimumOneCharSearch, ten } from 'src/app/supporting_files/shared/util/constants';
import { MaterialPrice } from 'src/app/supporting_files/shared/models/materialPrice';
import { HttpParams } from '@angular/common/http';
import { Observable, Subject, catchError, debounceTime, distinctUntilChanged, exhaustMap, map, of, pairwise, scan, startWith, switchMap, takeWhile, tap } from 'rxjs';
import { MaterialPriceBook } from 'src/app/supporting_files/shared/models/price-book';
import { RasterInit } from '../../base/raster-init';


@Component({
  selector: 'app-charge-item-dialog',
  templateUrl: './charge-item-dialog.component.html',
  styleUrls: ['./charge-item-dialog.component.scss']
})
export class ChargeItemDialogComponent extends AbstractMastersDirective implements OnInit {

  @ViewChild('materialpriceNgForm') materialPriceNgForm!: NgForm;
  public materialForm!: FormGroup;
  public materialPriceBookForm!: FormGroup;
  public matcher = new MyErrorStateMatcher();
  public material = new Material();
  public materialPrice = new MaterialPrice();
  public formOnSubmit = false;
  public dataSource: MaterialPrice[] = [];
  public filteredPricebook$!: Observable<MaterialPriceBook[]> | undefined;
  public nextPagePricebook$ = new Subject<void>();
  public rasterInit!: RasterInit;

  displayedColumns: string[] = ['priceBook', 'wef', 'expire', 'price', 'edit'];

  public typeList = [
    { key: 0, value: 'Investigation' },
    { key: 1, value: 'Others' },
  ]

  public testMeterialUpdateUrl = lisBaseUrl + 'updatematerial';
  public testMetirialSaveUrl = lisBaseUrl + 'add-materials'
  public deletematerialPriceUrl = lisBaseUrl + 'deletematerialsprice';
  public materialPriceSaveUrl = lisBaseUrl + 'add-materialsprice';
  public getPriceBookurl = lisBaseUrl + 'get-pricebooks';
  public getMaterialPriceListUrl = lisBaseUrl + 'get-materialpricebyID';


  constructor(private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<ChargeItemDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    private paginationService: PaginationService,
    private changeDetectorRef: ChangeDetectorRef, private renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);
    this.createMaterialFormGroup();
    this.createMaterialPriceBookFormGroup();
    this.setValidationPricebook();

    if (this.data.isUpdate) {
      this.material = this.data.object;
      this.materialForm.patchValue(this.material);
    }
  }
  ngOnInit(): void {
    this.loadPriceBook();
    if (this.data.isUpdate) {
      this.loadLabMaterialPrice()
    }
  }

  close() {
    this.dialogRef.close(this.material);
  }
  public displayPricebookFn(pricebook: MaterialPriceBook): string {
    return pricebook ? pricebook.name : '';
  }

  onScroll() {
    this.nextPagePricebook$.next();
  }

  private setValidationPricebook() {
    this.priceBook.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {
      if (preValue && typeof preValue === 'object') {
        this.priceBook.setValue(null, { emitEvent: true });
      }
      if (isPresentStringType(this.priceBook.value)) {
        this.priceBook.setErrors({
          invalidDepartment: true
        });
      }
    });
  }

  private loadPriceBook() {
    this.filteredPricebook$ = this.priceBook?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.priceBook.value !== 'object' || !this.priceBook.value) {
          let currentPage = 1;
          return this.nextPagePricebook$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.getPriceBookurl, currentPage, this.priceBook?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allDepartments: MaterialPriceBook[], newPricebook) => allDepartments.concat(newPricebook), []),
          );
        }
        return of([]);
      })
    )
  }


  getPageableData(apiUrl: string, page: number, searchValue: any): Observable<any[]> {
    const mapParam = new Map();
    mapParam.set('page', page - 1);
    mapParam.set('size', ten);
    mapParam.set('sort', 'name,asc');

    const isString = typeof searchValue === 'string' && (searchValue?.length >= minimumOneCharSearch);
    if (isString) {
      mapParam.set('searchText', searchValue);
    }
    return this.coreApiService.searchTypedValue(apiUrl, mapParam).pipe(
      catchError(error => {
        showErrorMessage(this.matSnackBar, error, false);
        return of([]);
      }),
      map(response => response.content)
    );
  }

  public loadLabMaterialPrice() {
    let params: HttpParams = new HttpParams();
    params = params.append('materialId', this.material.id)
    this.coreApiService.getAll(this.getMaterialPriceListUrl, (labMeterialPriceList: MaterialPrice[]) => {
      if (labMeterialPriceList != null) {
        this.dataSource = labMeterialPriceList;
      } else {
        console.log('No Data Found')
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public materialFormSubmit() {
    if (this.materialForm.valid) {
      this.setMaterialDetails();
      if (this.material?.id) {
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

  public materialPriceSubmit() {
    if (this.materialPriceBookForm.valid) {
      if (this.material?.id) {
        this.setMaterialPriceDetails();
      } else {
        this.showMessages(this.matSnackBar, 'Please Add Material First !');
      }
    }
    else {
      this.focusInvalidField();
    }
  }

  public setMaterialDetails() {
    Object.entries(this.materialForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof Material;
      this.material[unknownKey] = value as never;
    });
    this.formOnSubmit = true;
  }

  public setMaterialPriceDetails() {
    this.formOnSubmit = true;
    Object.entries(this.materialPriceBookForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof MaterialPrice;
      this.materialPrice[unknownKey] = value as never;
    });
    this.materialPrice.material = this.material;

    const isPricebookPresent = this.dataSource.some(
      (item) => item.materialPriceBook?.id === this.materialPrice.materialPriceBook?.id);

    if (isPricebookPresent) {
      this.showMessages(this.matSnackBar, 'Only one price per price book allowed !')
      return;
    } else {
      this.saveMaterialPrice()
    }

  }


  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.materialForm.controls).findIndex(key => this.materialForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  /**
* @description - Invoke update container.
*/
  private update() {
    this.coreApiService.update(this.testMeterialUpdateUrl, updateUserDetailsWithoutDate(this.material), (addedMaterial: Material) => {
      this.formOnSubmit = false;
      this.dialogRef.close(addedMaterial);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.testMetirialSaveUrl, setUserDetailsWithoutDate(this.material), (addedMaterial: Material) => {
      this.formOnSubmit = false;
      // this.dialogRef.close(addedMaterial);
      this.material = addedMaterial;
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private saveMaterialPrice() {
    this.coreApiService.save(this.materialPriceSaveUrl, setUserDetailsWithoutDate(this.materialPrice), (addedMaterialPrice: MaterialPrice) => {
      this.formOnSubmit = false;
      this.resetMaterialPrice();
      this.loadLabMaterialPrice();
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }

  public resetMaterialPrice() {
    this.formOnSubmit = false;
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
    this.materialPrice = new MaterialPrice();
    this.keyManager.setFirstItemActive();

  }

  /**
* @description - reset forms - this is work around .reset is not working in Angular
*/
  private resetForms() {
    this.materialPriceNgForm.resetForm();
  }


  public createMaterialFormGroup() {
    this.materialForm = this.formBuilder.group({
      name: [null, [Validators.required]],
      displayName: [null, [Validators.required]],
      code: [null, [Validators.required]],
      type: [null, [Validators.required]],
    });
  }

  public createMaterialPriceBookFormGroup() {
    this.materialPriceBookForm = this.formBuilder.group({
      materialPriceBook: [null, [Validators.required]],
      effectiveTime: [null, [Validators.required]],
      price: [null],
      expireTime: [null],
    });
  }

  public get priceBook(): AbstractControl {
    return this.materialPriceBookForm.get('materialPriceBook') as AbstractControl;
  }

  public delete(materialPrice: MaterialPrice) {
    const reloadData = this.showDeleteAlertMessage(materialPrice, 'MaterialPrice', this.deletematerialPriceUrl, this.rasterInit, materialPrice.materialPriceBook.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.showMessages(this.matSnackBar, 'Pricebook deleted successfully');
        this.loadLabMaterialPrice();
      }
    });
  }
}
