import { Component, HostBinding, ViewChild, Inject, OnInit, ViewEncapsulation, ChangeDetectorRef, Renderer2 } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { HttpParams } from '@angular/common/http';
import { Material } from 'src/app/supporting_files/shared/models/material';
import { lisBaseUrl, minimumOneCharSearch, ten } from 'src/app/supporting_files/shared/util/constants';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { showErrorMessage, isPresentStringType, setUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LabMaterialTest } from 'src/app/supporting_files/shared/models/lab-material-test';
import { LabTest } from 'src/app/supporting_files/shared/models/labTest';
import { Subject, Observable, of } from 'rxjs';
import { startWith, debounceTime, switchMap, exhaustMap, tap, takeWhile, scan, catchError, map, distinctUntilChanged, pairwise } from 'rxjs/operators';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { Router } from '@angular/router';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';


@Component({
  selector: 'app-material-map-test',
  templateUrl: './material-map-test.component.html',
  styleUrls: ['./material-map-test.component.scss'],
  // encapsulation: ViewEncapsulation.None
})
export class MaterialMapTestComponent extends AbstractMastersDirective implements OnInit {
  @HostBinding('class.full-height') fullHeight = true;
  public mapForm!: FormGroup;
  public material = new Material();
  public labMaterialtest = new LabMaterialTest();

  public testUrl = lisBaseUrl + 'get-tests';
  public materialUrl = lisBaseUrl + 'get-materials';
  public labMaterialTestUrl = lisBaseUrl + 'get-labMaterialTestByMaterial';
  public labMaterialUpdateTestUrl = lisBaseUrl + 'updateLabMaterialTests';

  public nextPageTest$ = new Subject<void>();
  public nextPageMaterial$ = new Subject<void>();

  public filteredTest$!: Observable<LabTest[]>;
  public filteredMaterial$: Observable<Material[]> | undefined;

  @ViewChild('table') table!: MatTable<LabMaterialTest>;
  public displayedColumns: string[] = ['position', 'department', 'sampleType', 'testName', 'isMaterial', 'delete'];
  // public dataSource = new MatTableDataSource;
  public dataSource!: LabMaterialTest[];
  dragDisabled = true;

  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<MaterialMapTestComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);

    this.material = data.object;
    this.createFormGroup();
    this.loadLabMaterialTest();
    this.setLabtestValidators();
    this.setLabMaterialValidators();
  }

  public createFormGroup() {
    this.mapForm = this.formBuilder.group({
      'test': [''],
      'material': ['']
    });
  }

  ngOnInit() {
    this.loadLabTest();
    this.loadMaterial();
  }

  ngAfterViewInit() {
    this.changeDetectorRef.detectChanges();
    super.ngAfterViewInit();
  }


  private setLabtestValidators() {
    this.labTest.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {
      if (preValue && typeof preValue === 'object') {
        this.labTest.setValue(null, { emitEvent: true });
      }
      if (isPresentStringType(this.labTest.value)) {
        this.labTest.setErrors({
          invalidDepartment: true
        });
      }
    });
  }

  private setLabMaterialValidators() {
    this.labMaterial.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue]) => {
      if (preValue && typeof preValue === 'object') {
        this.labMaterial.setValue(null, { emitEvent: true });

      }
      if (isPresentStringType(this.labTest.value)) {
        this.labMaterial.setErrors({
          invalidDepartment: true
        });
      }
    });
  }

  public deleteRow(materialTest: LabMaterialTest) {
    this.dataSource = this.dataSource.filter((data: LabMaterialTest) => data != materialTest);
  }


  onScroll(formField: string) {
    if (formField === 'test') {
      this.nextPageTest$.next();
    } else if (formField === 'material') {
      this.nextPageMaterial$.next();
    }
  }

  loadLabTest() {
    this.filteredTest$ = this.labTest?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.labTest.value !== 'object' || !this.labTest.value) {
          let currentPage = 1;
          return this.nextPageTest$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.testUrl, currentPage, this.labTest?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allTest: LabTest[], newTest) => allTest.concat(newTest), []),
          );
        }
        return of([]);
      })
    )
  }

  loadMaterial() {
    this.filteredMaterial$ = this.labMaterial?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.labMaterial.value !== 'object' || !this.labMaterial.value) {
          let currentPage = 1;
          return this.nextPageMaterial$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.materialUrl, currentPage, this.labMaterial?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allMaterial: Material[], newMaterial) => allMaterial.concat(newMaterial), []),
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

    return this.coreApiService.searchTypedValue(apiUrl, mapParam).pipe(
      catchError(error => {
        showErrorMessage(this.matSnackBar, error, false);
        return of([]);
      }),
      map(response => response.content)
    );
  }



  ngOnDestroy() {
    this.nextPageTest$.complete();
  }


  loadLabMaterialTest() {
    let params: HttpParams = new HttpParams();
    params = params.append('labMaterialId', this.data.object.id)

    this.coreApiService.getAll(this.labMaterialTestUrl, (testList: LabMaterialTest[]) => {
      this.dataSource = testList;
    }, (error) => {

      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  addTest() {
    const test = this.mapForm.get('test')?.value as LabTest;
    const isObject = typeof test === 'object' && test !== null;

    if (isObject) {
      const isTestPresent = this.dataSource.some(
        (item) => item.test?.id === test.id
      );

      if (isTestPresent) {
        this.showMessages(this.matSnackBar, 'Test Already Present')
      } else {
        this.labMaterialtest = new LabMaterialTest();
        this.labMaterialtest.material = this.material;
        this.labMaterialtest.sampleType = test.sampleType;
        this.labMaterialtest.department = test.department;
        this.labMaterialtest.test = test;
        this.dataSource = [this.labMaterialtest, ...this.dataSource];
        this.mapForm.get('test')?.setValue('');
      }
    }
  }


  addMaterial() {
    const materialList = this.mapForm.get('material')?.value;
    const isObject = typeof materialList === 'object' && materialList !== null;
    if (isObject) {
      this.addMaterialTestList(materialList.id);
      this.mapForm.get('material')?.setValue('');
    }
  }

  addMaterialTestList(id: number) {
    let params: HttpParams = new HttpParams();
    params = params.append('labMaterialId', id)

    this.coreApiService.getAll(this.labMaterialTestUrl, (testList: LabMaterialTest[]) => {
      testList.forEach(list => {
        list.subMaterial = list.material
        list.material = this.material;
      });
      this.addDataSource(testList);
    }, (error) => {

      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  private addDataSource(testList: LabMaterialTest[]) {

    const duplicates = testList.filter((test) =>
      this.dataSource.some((item) => item.test?.id === test.test?.id)
    );

    if (duplicates.length > 0) {
      const duplicateNames = duplicates.map((test) => test.test?.name || test.test?.id).join(', ');
      this.showMessages(this.matSnackBar, `Test All Ready Exist: ${duplicateNames}`);
      return;
    }
    this.dataSource = [...this.dataSource, ...testList];
  }


  selectedMaterialIndex: number = 0;


  dropTable(event: CdkDragDrop<LabMaterialTest[]>) {

    this.dragDisabled = true;
    const prevIndex = this.dataSource.findIndex((d: LabMaterialTest) => d === event.item.data);
    moveItemInArray(this.dataSource, prevIndex, event.currentIndex);
    this.selectedMaterialIndex = event.currentIndex;
    this.table.renderRows();
  }


  logRowValues() {
    const renderedRows = this.table?.dataSource || [];

  }

  public displayTestFn(labTest: LabTest) {
    return labTest ? labTest.name : '';
  }
  public displayMaterialFn(material: Material) {
    return material ? material.name : '';
  }

  public get labTest(): AbstractControl {
    return this.mapForm.get('test') as AbstractControl;
  }

  public get labMaterial(): AbstractControl {
    return this.mapForm.get('material') as AbstractControl;
  }


  public save() {
    let params: HttpParams = new HttpParams();
    params = params.append('materialId', this.material.id)
    this.coreApiService.save(this.labMaterialUpdateTestUrl, setUserDetailsWithoutDate(this.dataSource), (addedlabMaterialTest: string) => {
      this.showMessages(this.matSnackBar, 'Material Updated Successfully')
      this.dialogRef.close(addedlabMaterialTest);
    }, (error) => {
      this.changeDetectorRef.markForCheck();
      showErrorMessage(this.matSnackBar, error);
    }, params);
  }

}
