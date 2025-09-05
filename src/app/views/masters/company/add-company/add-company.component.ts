import { Component, Inject, ChangeDetectorRef, OnInit, HostListener, ViewChildren, QueryList } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl, AbstractControl } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl, minimumOneCharSearch, ten } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage, updateUserDetailsWithoutDate, setUserDetailsWithoutDate, objectComparator, isPresentStringType } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { Observable, Subject, catchError, debounceTime, distinctUntilChanged, exhaustMap, map, of, pairwise, scan, startWith, switchMap, takeWhile, tap } from 'rxjs';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';
import { MaterialPriceBook } from 'src/app/supporting_files/shared/models/price-book';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';

@Component({
  selector: 'app-add-company',
  templateUrl: './add-company.component.html',
  styleUrls: ['./add-company.component.scss']
})
export class AddCompanyComponent extends AbstractMastersDirective implements OnInit {


  // Essential Objects
  public filteredPricebook$!: Observable<MaterialPriceBook[]> | undefined;
  @ViewChildren(MatAutocompleteTrigger) autocompleteTriggers!: QueryList<MatAutocompleteTrigger>;
  public nextPagePricebook$ = new Subject<void>();
  public companyForm!: FormGroup;
  public matcher = new MyErrorStateMatcher();
  public company = new Company();
  public formOnSubmit = false;

  // company Url
  public companySaveUrl = lisBaseUrl + 'add-clients';
  public companyUpdateUrl = lisBaseUrl + 'updateclient';
  public getPriceBookurl = lisBaseUrl + 'get-pricebooks';


  constructor(private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<AddCompanyComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    private changeDetectorRef: ChangeDetectorRef,) {

    super(coreApiService, paginationService, matSnackBar);

    this.createFormgroup();
    this.setValidationPricebook();
    this.company = this.data.object;
    this.companyForm.patchValue(this.company);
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
      } else {
        this.setFocusForRequiredField(index);
      }

      this.autocompleteTriggers.forEach(trigger => trigger.closePanel());

      keyboardEvent.preventDefault();
    }
  }

  ngOnInit(): void {
    this.loadPriceBook();
  }

  private loadPriceBook() {
    this.filteredPricebook$ = this.pricebook?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.pricebook.value !== 'object' || !this.pricebook.value) {
          let currentPage = 1;
          return this.nextPagePricebook$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.getPriceBookurl, currentPage, this.pricebook?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allDepartments: MaterialPriceBook[], newPricebook) => allDepartments.concat(newPricebook), []),
          );
        }
        return of([]);
      })
    )
  }

  private setValidationPricebook() {
    this.pricebook.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {
      if (preValue && typeof preValue === 'object') {
        this.pricebook.setValue(null, { emitEvent: true });
      }
      if (isPresentStringType(this.pricebook.value)) {
        this.pricebook.setErrors({
          invalidDepartment: true
        });
      }
    });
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

  onScroll() {
    this.nextPagePricebook$.next();
  }


  public createFormgroup() {
    this.companyForm = this.formBuilder.group({
      name: [null, [Validators.required]],
      materialPriceBook: [null, [Validators.required]],
      city: [null],
      phone: [null],
      fax: [null],
      type: [null],
      discountPercent: [null],
      allowReferenceNo: [false],
      exempted: [false],
      exemptedDoctor: [false],
      contactPerson: [null],
      designation: [null],
      contactPersonMobile: [null],
      email: [null],
      address1: [null],
      address2: [null],
      address3: [null],
      pincode: [null],
    });

  }
  public submitCompanyDetails() {
    if (this.companyForm.valid) {
      this.setCompanyDetails();
      if (this.company?.id) {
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

  private setCompanyDetails() {
    Object.entries(this.companyForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof Company;
      this.company[unknownKey] = value as never;
    });
    this.company.name = String(this.companyName.value).trim();
    this.formOnSubmit = true;
  }

  /**
* @description - Invoke update material.
*/
  private update() {
    this.coreApiService.update(this.companyUpdateUrl, updateUserDetailsWithoutDate(this.company), (updatedCompany: Company) => {
      this.formOnSubmit = false;
      this.showMessages(this.matSnackBar, 'Client Updated Successfully');
      this.dialogRef.close(updatedCompany);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  public displayPricebookFn(pricebook: MaterialPriceBook): string {
    return pricebook ? pricebook.name : '';
  }

  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.companySaveUrl, setUserDetailsWithoutDate(this.company), (addedCompany: Company) => {
      this.formOnSubmit = false;
      this.showMessages(this.matSnackBar, 'Client Added Successfully');
      this.dialogRef.close(addedCompany);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck();
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Method to focus invalid field.
  */
  private focusInvalidField() {
    const index = Object.keys(this.companyForm.controls).findIndex(key => this.companyForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  public get companyName(): AbstractControl {
    return this.companyForm.get('name') as AbstractControl;
  }

  public get pricebook(): AbstractControl {
    return this.companyForm.get('materialPriceBook') as AbstractControl;
  }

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
  
}
