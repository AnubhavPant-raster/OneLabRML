import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, HostListener, OnDestroy, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators, AbstractControl, NgForm } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTable, MatTableDataSource, MatTableDataSourcePaginator } from '@angular/material/table';
import { Router } from '@angular/router';
import { LabTestReferenceRange } from 'src/app/supporting_files/shared/models/labTestReferenceRange';
import { LabTest } from 'src/app/supporting_files/shared/models/labTest';
import { AddMethodologiesComponent } from '../add-methodologies/add-methodologies.component';
import { AddReferenceRangesComponent } from '../add-reference-ranges/add-reference-ranges.component';
import { lisBaseUrl, minimumOneCharSearch, ten } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { isPresentStringType, setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { LabDepartment } from 'src/app/supporting_files/shared/models/labDepartment';
import { Observable, of, Subject } from 'rxjs';
import { LabSampleType } from 'src/app/supporting_files/shared/models/labSampletype';
import { MatAutocomplete, MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { LabContainerType } from 'src/app/supporting_files/shared/models/labContainer';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { Location } from '@angular/common';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';
import { HttpParams } from '@angular/common/http';
import { LabTestMethodology } from 'src/app/supporting_files/shared/models/labTestMethodology';
import { isPresentAndHasValue } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';
import { startWith, debounceTime, switchMap, exhaustMap, tap, takeWhile, scan, catchError, map, distinctUntilChanged, pairwise } from 'rxjs/operators';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { genderList, ResultTypesList } from 'src/app/supporting_files/shared/util/common-list';



@Component({
  selector: 'app-addtest',
  templateUrl: './addtest.component.html',
  styleUrls: ['./addtest.component.scss']
})
export class AddtestComponent extends AbstractMastersDirective implements OnInit, AfterViewInit, OnDestroy {

  // Component essential Object Variables
  public test = new LabTest();
  public department = new LabDepartment();
  public selectedLabTestMethodology = new LabTestMethodology();


  public filteredDepartments$!: Observable<LabDepartment[]> | undefined;
  public filteredSampleTypes$: Observable<LabSampleType[]> | undefined;
  public filteredContainerTypes$: Observable<LabContainerType[]> | undefined;


  public nextPageDepartment$ = new Subject<void>();
  public nextPageSampleType$ = new Subject<void>();
  public nextPageContainerType$ = new Subject<void>();

  public testForm!: FormGroup;
  public matcher = new MyErrorStateMatcher();
  public formOnSubmit = false;
  public methodologyLoading: boolean = false;
  public referenceRangeLoading: boolean = false;

  dragDisabled = true;

  //Essential Url
  public departmentUrl = lisBaseUrl + 'get-departments';
  public sampleTypeUrl = lisBaseUrl + 'get-sampletypes';
  public containerUrl = lisBaseUrl + 'get-containers';
  public methodologyUrl = lisBaseUrl + 'get-testmethodologybytestid';
  public referenceRangeUrl = lisBaseUrl + 'get-testreferencerangebytestid';
  public updatePriorityUrl = lisBaseUrl + 'updatePriority';

  public testUpdateUrl = lisBaseUrl + 'updatetest';
  public testSaveUrl = lisBaseUrl + 'add-tests'

  //Essential AutoComplete Objects
  labDept: LabDepartment[] = [];
  labSample: LabSampleType[] = [];
  labContainer: LabContainerType[] = [];

  public resultTypesList = ResultTypesList;

  public restrictToTypesList = [
    { key: 0, value: 'FOR ALL' },
    { key: 1, value: 'GENDER' },
    { key: 2, value: 'AGE' },
    { key: 3, value: 'GENDER & AGE' }
  ]

  public ageTypesList = [
    { key: 0, value: 'YEARS' },
    { key: 1, value: 'MONTHS' },
    { key: 2, value: 'DAYS' }
  ]

  public genderList = genderList;

  //Essential References 
  @ViewChild('sampletypeAuto') sampletypeAuto!: MatAutocomplete;
  @ViewChild('containertypeAuto') containertypeAuto!: MatAutocomplete;
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild('addTestForm') addTestForm!: NgForm;
  @ViewChildren(MatAutocompleteTrigger) autocompleteTriggers!: QueryList<MatAutocompleteTrigger>;
  @ViewChild('table') table!: MatTable<LabTestMethodology>;


  public displayedColumns: string[] = ['name', 'active'];
  public displayedColumns1: string[] = ['equipment', 'scale', 'active'];
  public displayedColumns2: string[] = ['gender', 'referenceRange', 'active'];


  public dataSource = new MatTableDataSource<LabTest>;
  public labTestMethodologyList: LabTestMethodology[] = [];
  public labTestReferenceRangeList = new MatTableDataSource<LabTestReferenceRange>;
  public capacityList: string[] = [
    'ml', 'kg'
  ]

  public selectedRackIndex = 0;

  constructor(private formBuilder: FormBuilder,
    private location: Location,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);

    this.createFormGroup();
    this.setValidationDepartment();
    this.setValidationSampleType();
    this.setValidationContainerType();

    const test = this.router.getCurrentNavigation()?.extras?.state?.['test'];
    if (test) {
      this.test = Object.assign({}, test);
      this.testForm.patchValue(this.test);
      if (this.test.calculatedResult) {
        this.testForm.get('formula')?.enable();
      }
      this.loadLabtestMethodology()
    }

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


  public createFormGroup() {
    this.testForm = this.formBuilder.group({
      name: [null, [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      printText: [null, [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      department: [null, [Validators.required]],
      code: [null, [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]],
      sampleType: [null, [Validators.required]],
      containerType: [null, [Validators.required]],
      qty: [null, [Validators.required]],
      unit: ['ml'],
      days: [{ value: null, disabled: true }],
      hours: [{ value: null, disabled: true }],
      minutes: [{ value: null, disabled: true }],
      temperature: [{ value: null, disabled: true }],
      tempUnit: [{ value: null, disabled: true }],
      displayOrder: [null],
      outsourced: [false],
      restrictResult: [false],
      groupCode:[null],
      calculatedResult: [false],
      formula: [{ value: null, disabled: true }],
      remarks: [''],
    });
  }

  ngOnInit() {
    this.testForm.get('calculatedResult')?.valueChanges.subscribe((value: boolean) => {
      const calculationControl = this.testForm.get('formula');

      if (value) {
        calculationControl?.enable();

      } else {
        calculationControl?.reset();
        calculationControl?.disable();
      }
    });

    this.loadDepartment();
    this.loadSampleTypes();
    this.loadContainerTypes();
  }

  onScroll(formField: string) {
    if (formField === 'department') {
      this.nextPageDepartment$.next();
    } else if (formField === 'sampleType') {
      this.nextPageSampleType$.next();
    } else if (formField === 'containerType') {
      this.nextPageContainerType$.next();
    }
  }

  private loadLabtestMethodology() {

    this.methodologyLoading = true;
    let params: HttpParams = new HttpParams();
    params = params.append('labTestId', this.test.id)

    this.coreApiService.getAll(this.methodologyUrl, (labtestMethodologyList: LabTestMethodology[]) => {
      if (isPresentAndHasValue(labtestMethodologyList)) {
        this.labTestMethodologyList = labtestMethodologyList;
        this.selectedLabTestMethodology = labtestMethodologyList[0];
        this.selectedRackIndex = 0;
        if (!this.selectedLabTestMethodology.staticReference) {
          this.loadReferenceRangeByMethodology();
        } else {
          this.refreshReferenceRangeTable();
        }
      }
      this.methodologyLoading = false;
    }, (error) => {

      showErrorMessage(this.matSnackBar, error);
      this.methodologyLoading = false;
    }, params
    )

  }

  private loadReferenceRangeByMethodology() {

    this.referenceRangeLoading = true;
    let params: HttpParams = new HttpParams();
    params = params.append('labTestId', this.test.id);
    params = params.append('labMethodologyId', this.selectedLabTestMethodology?.methodology?.id);
    params = params.append('labEquipmentId', this.selectedLabTestMethodology?.equipment?.id);

    this.coreApiService.getAll(this.referenceRangeUrl, (labtestReferenceRangeList: LabTestReferenceRange[]) => {
      this.labTestReferenceRangeList.data = labtestReferenceRangeList
      this.referenceRangeLoading = false;
    }, (error) => {
      this.refreshReferenceRangeTable();
      this.referenceRangeLoading = false;
      showErrorMessage(this.matSnackBar, error)
    }, params
    )

  }

  private loadDepartment() {
    this.filteredDepartments$ = this.departmentName?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.departmentName.value !== 'object' || !this.departmentName.value) {
          let currentPage = 1;
          return this.nextPageDepartment$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.departmentUrl, currentPage, this.departmentName?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allDepartments: LabDepartment[], newDepartment) => allDepartments.concat(newDepartment), []),
          );
        }
        return of([]);
      })
    )
  }

  loadSampleTypes() {
    this.filteredSampleTypes$ = this.sampleType?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.sampleType.value !== 'object' || !this.sampleType.value) {
          let currentPage = 1;
          return this.nextPageSampleType$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.sampleTypeUrl, currentPage, this.sampleType?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allSampleTypes: LabSampleType[], newSampleType) => allSampleTypes.concat(newSampleType), []),
          );
        }
        return of([]);
      })
    )
  }

  loadContainerTypes() {
    this.filteredContainerTypes$ = this.containerType?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.containerType.value !== 'object' || !this.containerType.value) {
          let currentPage = 1;
          return this.nextPageContainerType$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.containerUrl, currentPage, this.containerType?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allContainers: LabContainerType[], newContainer) => allContainers.concat(newContainer), []),
          );
        }
        return of([]);
      })
    )
  }

  // Define a generic function to get pageable data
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

  ngOnDestroy() {
    this.nextPageSampleType$.complete();
    this.nextPageContainerType$.complete();
    this.nextPageDepartment$.complete();
  }


  ngAfterViewInit() {
    this.changeDetectorRef.detectChanges();
    super.ngAfterViewInit();
  }

  public onSubmit() {
    if (this.testForm.valid) {
      this.setTestSetails();
      if (this.test?.id) {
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


  private refreshReferenceRangeTable() {
    this.labTestReferenceRangeList = new MatTableDataSource<LabTestReferenceRange>();
  }

  /**
* @description - Invoke update container.
*/
  private update() {
    this.coreApiService.update(this.testUpdateUrl, updateUserDetailsWithoutDate(this.test), (updatedTest: LabTest) => {
      this.formOnSubmit = false;
      this.showMessages(this.matSnackBar, 'Test Updated Successfully..');
      this.goBack();
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }

  /**
* @description - Invoke adding device.
*/
  private save() {
    this.coreApiService.save(this.testSaveUrl, setUserDetailsWithoutDate(this.test), (addedTest: LabTest) => {
      this.formOnSubmit = false;
      this.test = addedTest;
      this.showMessages(this.matSnackBar, 'Test Saved Successfully..');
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
    const index = Object.keys(this.testForm.controls).findIndex(key => this.testForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

  private setTestSetails() {

    Object.entries(this.testForm.getRawValue()).forEach(([key, value]) => {
      const unknownKey = key as keyof LabTest;
      this.test[unknownKey] = value as never;
    });
    this.test.name = String(this.testName.value).trim();
    this.formOnSubmit = true;
  }


  public goBack() {
    this.router.navigate(['preferences/tests']);
  }


  addMethodologiesDialog() {
    const dialogRef = this.dialog.open(AddMethodologiesComponent, { width: '1000px', disableClose: true, autoFocus: false, data: { Object: this.test } });
    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        this.loadLabtestMethodology();
      }
    });
  }

  updateMethodologiesDialog(labTestMethodology: LabTestMethodology) {
    const dialogRef = this.dialog.open(AddMethodologiesComponent,
      { width: '1000px', disableClose: true, autoFocus: false, data: { Object: this.test, isUpdate: true, labTestMethodology: labTestMethodology } });
    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        this.loadLabtestMethodology();
      }
    });
  }

  updateReferenceRangeDialog(referenceRange: LabTestReferenceRange) {

    const dialogRef = this.dialog.open(AddReferenceRangesComponent, { width: '600px', disableClose: true, autoFocus: false, data: { isUpdate: true, labTestReferenceRange: referenceRange } });
    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        this.loadReferenceRangeByMethodology();
      }
    });

  }

  addReferenceranges() {
    if (!this.selectedLabTestMethodology.staticReference) {
      const dialogRef = this.dialog.open(AddReferenceRangesComponent, { width: '600px', disableClose: true, autoFocus: false, data: { isUpdate: false, labTest: this.test, labTestMethodology: this.selectedLabTestMethodology } });
      dialogRef.afterClosed().subscribe((data) => {
        if (data) {
          this.loadReferenceRangeByMethodology();
        }
      });
    } else {
      showErrorMessage(this.matSnackBar, 'Reference Ranges are only for numeric results with dynamic reference scale !');
    }
  }


  public onMethodologyRowClick(selectedRow: LabTestMethodology, index: number) {
    this.selectedRackIndex = index;
    this.selectedLabTestMethodology = selectedRow;
    if (!this.selectedLabTestMethodology.staticReference) {
      this.loadReferenceRangeByMethodology();
    } else {
      this.refreshReferenceRangeTable();
    }
  }


  private setValidationDepartment() {
    this.departmentName.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {
      if (preValue && typeof preValue === 'object') {
        this.departmentName.setValue(null, { emitEvent: true });
      }
      if (isPresentStringType(this.departmentName.value)) {
        this.departmentName.setErrors({
          invalidDepartment: true
        });
      }
    });
  }

  private setValidationSampleType() {
    this.sampleType.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {
      if (preValue && typeof preValue === 'object') {
        this.sampleType.setValue(null, { emitEvent: false });
      }
      if (isPresentStringType(this.sampleType.value)) {
        this.sampleType.setErrors({
          invalidSampleType: true
        });
      }
    });
  }


  public dropTable(event: CdkDragDrop<any>) {
    this.dragDisabled = true;
    const prevIndex = this.labTestMethodologyList.findIndex((d: any) => d === event.item.data);
    moveItemInArray(this.labTestMethodologyList, prevIndex, event.currentIndex);
    this.selectedRackIndex = event.currentIndex;
    this.table.renderRows();
  }



  public updatePriority() {
    this.coreApiService.update(this.updatePriorityUrl, this.labTestMethodologyList, (updatedMethodology: any) => {
      this.loadLabtestMethodology();
      this.showMessages(this.matSnackBar, 'Priority Updated...');
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    });
  }



  private setValidationContainerType() {
    this.containerType.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {

      if (preValue && typeof preValue === 'object') {
        this.containerType.setValue(null, { emitEvent: false });
      }
      if (isPresentStringType(this.containerType.value)) {
        this.containerType.setErrors({
          invalidContainerType: true
        });
      }
    });
  }


  public displayDepartmentFn(department: LabDepartment): string {
    return department ? department.name : '';
  }

  public displaySampleTypeFn(sampleType: LabSampleType) {
    return sampleType ? sampleType.name : '';
  }

  public displayContainerFn(containerType: LabContainerType) {
    return containerType ? containerType.name : '';
  }


  public get testName(): AbstractControl {
    return this.testForm.get('name') as AbstractControl;
  }

  public departmentSelectedEvent(selectedDepartment: LabDepartment) {
    console.log("Lab Department :", selectedDepartment)
  }
  public sampleTypeSelectedEvent(selectSampleType: LabSampleType) {
    console.log("Lab SampleType :", selectSampleType)
  }
  public containerTypeSelectedEvent(selectedContainerType: LabContainerType) {
    console.log("Lab Container Type :", selectedContainerType)
  }



  public get departmentName(): AbstractControl {
    return this.testForm.get('department') as AbstractControl;
  }

  public get containerType(): AbstractControl {
    return this.testForm.get('containerType') as AbstractControl;
  }

  public get sampleType(): AbstractControl {
    return this.testForm.get('sampleType') as AbstractControl;
  }

  public get testname(): AbstractControl {
    return this.testForm.get('name') as AbstractControl;
  }

  public get printText(): AbstractControl {
    return this.testForm.get('printText') as AbstractControl;
  }

  public get code(): AbstractControl {
    return this.testForm.get('code') as AbstractControl;
  }

  public get sampleQuantity(): AbstractControl {
    return this.testForm.get('qty') as AbstractControl;
  }


  public ageSelector(value: number) {
    return this.ageTypesList[value].value;
  }

  public resultType(value: number) {
    return this.resultTypesList[value].value;
  }

  public restrictTo(value: number) {
    return this.restrictToTypesList[value].value;
  }

  public getGender(value: number) {
    return this.genderList[value].value;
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
