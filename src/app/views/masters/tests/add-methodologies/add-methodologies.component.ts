import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, HostListener, Inject, OnInit, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { lisBaseUrl, minimumOneCharSearch, ten } from 'src/app/supporting_files/shared/util/constants';
import { LabEquipment } from 'src/app/supporting_files/shared/models/labEquipment';
import { isPresentStringType, setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { Observable, Subject, catchError, debounceTime, distinctUntilChanged, exhaustMap, map, of, pairwise, scan, startWith, switchMap, takeWhile, tap } from 'rxjs';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';
import { LabMethodology } from 'src/app/supporting_files/shared/models/labMethodology';
import { LabTestMethodology } from 'src/app/supporting_files/shared/models/labTestMethodology';
import { LabTest } from 'src/app/supporting_files/shared/models/labTest';
import { MatSelectChange } from '@angular/material/select';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { ResultTypesList } from 'src/app/supporting_files/shared/util/common-list';


@Component({
  selector: 'app-add-methodologies',
  templateUrl: './add-methodologies.component.html',
  styleUrls: ['./add-methodologies.component.scss']
})
export class AddMethodologiesComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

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


  @HostBinding('class.full-height') fullHeight = true;
  public methodologiesForm!: FormGroup;
  public labEquipment: LabEquipment[] = [];
  public labMethodology: LabMethodology[] = [];
  @ViewChildren(MatAutocompleteTrigger) autocompleteTriggers!: QueryList<MatAutocompleteTrigger>;

  public labTestMethodology = new LabTestMethodology();
  public labTest = new LabTest();
  public formOnSubmit = false;
  public matcher = new MyErrorStateMatcher();

  public nextPageEquipments$ = new Subject<void>();
  public nextPageMethodology$ = new Subject<void>();

  public resultTypesList = ResultTypesList;

  public restrictToTypesList = [
    { key: 0, value: 'FOR ALL' },
    { key: 1, value: 'GENDER' },
    { key: 2, value: 'AGE' },
    { key: 3, value: 'GENDER & AGE' }
  ]

  public filteredEquipments$!: Observable<LabEquipment[]> | undefined;
  public filteredMethodology$!: Observable<LabMethodology[]> | undefined;

  //Essential Url
  public equipmentUrl = lisBaseUrl + 'get-equipments';
  public methodologyUrl = lisBaseUrl + 'get-methodologies';

  public testMethodolodyUpdateUrl = lisBaseUrl + 'updatemethodologies';
  public testMethodolodySaveUrl = lisBaseUrl + 'add-testmethodology'


  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<AddMethodologiesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);
    this.createFormGroup();
    this.setValidationEquipment();
    this.setValidationMethodology();
    this.labTest = this.data.Object
    if (this.data.isUpdate && this.data.labTestMethodology) {
      this.labTestMethodology = this.data.labTestMethodology;
      this.methodologiesForm.patchValue(this.labTestMethodology);
    }
  }

  ngOnInit(): void {
    this.changeDetectorRef.detectChanges();
    this.initialEnable()
  }

  ngAfterViewInit() {
    this.changeDetectorRef.detectChanges();
    super.ngAfterViewInit();
    this.loadEquipment();
    this.loadMethodology();
  }

  onResultTypeChange(event: MatSelectChange) {
    this.disableSetup(event.value)
  }

  private disableSetup(disablevalue: any) {
    const option = this.methodologiesForm.get('options');
    const restrictTo = this.methodologiesForm.get('restrictTo');
    const isStatic = this.methodologiesForm.get('staticReference');
    const referenceRange = this.methodologiesForm.get('referenceDescription');
    const isDynamic = this.methodologiesForm.get('dynamicReference');

    switch (disablevalue) {
      case 2:
        option?.enable();
        restrictTo?.reset();
        restrictTo?.disable();
        isDynamic?.disable();
        isDynamic?.setValue(false);
        isStatic?.setValue(true);
        isStatic?.disable();
        referenceRange?.enable();
        break;
      case 0:
      case 1:
        restrictTo?.enable();
        option?.reset();
        option?.disable();
        isStatic?.enable();
        isDynamic?.enable();
        break;
      case 3:
      case 4:
      case 5:
        isStatic?.setValue(true);
        isStatic?.disable();
        isDynamic?.disable();
        isDynamic?.setValue(false)
        referenceRange?.enable();
        restrictTo?.reset();
        restrictTo?.disable();
        option?.reset();
        option?.disable();
        break;
      default:
        restrictTo?.disable();
        option?.disable();
        break;
    }

  }

  public initialEnable() {
    const referenceRange = this.methodologiesForm.get('referenceDescription');
    const isDynamic = this.methodologiesForm.get('dynamicReference');
    if (this.data.isUpdate) {
      this.disableSetup(this.labTestMethodology.resultType);
      if (this.labTestMethodology.staticReference) {
        referenceRange?.enable();
      } else {
        referenceRange?.disable();
        isDynamic?.setValue(true);
      }
    } else {
      const option = this.methodologiesForm.get('options');
      const isStatic = this.methodologiesForm.get('staticReference');
      const isDynamic = this.methodologiesForm.get('dynamicReference');
      option?.disable();
      isStatic?.enable();
      isDynamic?.enable();
    }
  };

  public staticCheckBoxChange(event: MatCheckboxChange) {
    const isChecked = event.checked;

    const isDynamic = this.methodologiesForm.get('dynamicReference');
    const referenceRange = this.methodologiesForm.get('referenceDescription');
    if (isChecked) {
      isDynamic?.setValue(false);
      referenceRange?.enable();
    } else {
      isDynamic?.setValue(true);
      referenceRange?.disable();
    }
  }

  public dynamicCheckBoxChange(event: MatCheckboxChange) {
    const isChecked = event.checked;
    const isStatic = this.methodologiesForm.get('staticReference');
    const referenceRange = this.methodologiesForm.get('referenceDescription');
    if (isChecked) {
      isStatic?.setValue(false);
      referenceRange?.reset();
      referenceRange?.disable();
    } else {
      isStatic?.setValue(true);
      referenceRange?.enable();
      referenceRange?.setValue('');
    }
  }



  public createFormGroup() {
    this.methodologiesForm = this.formBuilder.group({
      equipment: [null, [Validators.required]],
      machineTestCode: [null, [Validators.required]],
      methodology: [null, [Validators.required]],
      prefix: [null],
      suffix: [null],
      unitDescription: [null],
      resultType: [null, [Validators.required]],
      options: [{ value: null, disabled: true }],
      restrictTo: [{ value: null, disabled: false }, [Validators.required]],
      staticReference: [true],
      referenceDescription: [null, [Validators.required]],
      dynamicReference: [null]
    })
  }


  private loadEquipment() {
    this.filteredEquipments$ = this.equipmentName?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.equipmentName.value !== 'object' || !this.equipmentName.value) {
          let currentPage = 1;
          return this.nextPageEquipments$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.equipmentUrl, currentPage, this.equipmentName?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allEquipments: LabEquipment[], newEquipment) => allEquipments.concat(newEquipment), []),
          );
        }
        return of([]);
      })
    )
  }

  private loadMethodology() {
    this.filteredMethodology$ = this.methodologyName?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.methodologyName.value !== 'object' || !this.methodologyName.value) {
          let currentPage = 1;
          return this.nextPageMethodology$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.methodologyUrl, currentPage, this.methodologyName?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allMethodology: LabMethodology[], newMethodology) => allMethodology.concat(newMethodology), []),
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
    // if (searchValue) {
    //   const searchText = typeof searchValue === 'object' ? String(searchValue).trim() : searchValue.name;
    //   mapParam.set('searchText', searchText);
    // }
    return this.coreApiService.searchTypedValue(apiUrl, mapParam).pipe(
      catchError(error => {
        showErrorMessage(this.matSnackBar, error, false);
        return of([]);
      }),
      map(response => response.content)
    );
  }

  public displayEquipmentFn(equipment: LabEquipment): string {
    return equipment ? equipment.name : '';
  }

  public displayMethodologyFn(methodology: LabMethodology): string {
    return methodology ? methodology.name : '';
  }


  public get equipmentName(): AbstractControl {
    return this.methodologiesForm.get('equipment') as AbstractControl;
  }

  public get methodologyName(): AbstractControl {
    return this.methodologiesForm.get('methodology') as AbstractControl;
  }


  private setValidationEquipment() {
    this.equipmentName.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {

      if (preValue && typeof preValue === 'object') {
        this.equipmentName.setValue(null, { emitEvent: false });
      }
      if (isPresentStringType(this.equipmentName.value)) {
        this.equipmentName.setErrors({
          invalidEquipment: true
        });
      }
    });
  }

  private setValidationMethodology() {
    this.methodologyName.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {

      if (preValue && typeof preValue === 'object') {
        this.methodologyName.setValue(null, { emitEvent: false });
      }
      if (isPresentStringType(this.methodologyName.value)) {
        this.methodologyName.setErrors({
          invalidMethodology: true
        });
      }
    });
  }



  onSubmit() {
    if (this.methodologiesForm.valid) {
      this.setMethodologiesDetails();
      if (this.labTestMethodology?.id) {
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


  onScroll(formField: string) {
    if (formField === 'labEquipment') {
      this.nextPageEquipments$.next();
    } else if (formField === 'labMethodology') {
      this.nextPageMethodology$.next();
    }
  }


  /**
* @description - Invoke update container.
*/
  private update() {
    this.coreApiService.update(this.testMethodolodyUpdateUrl, updateUserDetailsWithoutDate(this.labTestMethodology), (updatedLabtestMethodology: LabTestMethodology) => {
      this.formOnSubmit = false;
      this.dialogRef.close(updatedLabtestMethodology);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.testMethodolodySaveUrl, setUserDetailsWithoutDate(this.labTestMethodology), (addLabtestMethodology: LabTestMethodology) => {
      this.formOnSubmit = false;
      this.dialogRef.close(addLabtestMethodology);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
  * @description - Method to focus invalid field.
  */
  private focusInvalidField() {
    const index = Object.keys(this.methodologiesForm.controls).findIndex(key => this.methodologiesForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  private setMethodologiesDetails() {
    Object.entries(this.methodologiesForm.getRawValue()).forEach(([key, value]) => {
      const unknownKey = key as keyof LabTestMethodology;
      this.labTestMethodology[unknownKey] = value as never;
    });
    this.labTestMethodology.test = this.labTest;
    this.labTestMethodology.department = this.labTest.department;
    this.labTestMethodology.name = this.labTestMethodology.methodology.name + '(' + this.labTestMethodology.equipment.name + ')';
    this.formOnSubmit = true;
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

}
