import { Component, ViewEncapsulation, OnInit, HostBinding, ViewChild, AfterViewInit, ChangeDetectorRef, OnDestroy, TemplateRef } from '@angular/core';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { LabTest } from 'src/app/supporting_files/shared/models/labTest';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { FormControl, FormBuilder, NgForm } from '@angular/forms';
import { LabDepartment } from 'src/app/supporting_files/shared/models/labDepartment';
import { MatTableDataSource } from '@angular/material/table';
import { lisBaseUrl, minimumOneCharSearch, ten } from 'src/app/supporting_files/shared/util/constants';
import { Router } from '@angular/router';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { isPresentObject, mapParam, setMapFilterParam, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { Observable, Subject, catchError, debounceTime, distinctUntilChanged, exhaustMap, map, of, pairwise, scan, startWith, switchMap, takeWhile, tap } from 'rxjs';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatDialog } from '@angular/material/dialog';



@Component({
  selector: 'app-tests',
  templateUrl: './tests.component.html',
  styleUrls: ['./tests.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class TestsComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {
  // Component essential Variables
  public labTest = new LabTest();

  //Essential  Objects
  public rasterInit!: RasterInit;
  departmentControl = new FormControl();
  filteredDepartmentList!: Observable<LabDepartment[]> | undefined;
  labDept: LabDepartment[] = [];

  public nextPageDepartment$ = new Subject<void>();

  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild('testNgForm') testNgForm!: NgForm;


  //Mat Table Variables
  public displayedColumns: string[] = ['id', 'name', 'code', 'department', 'sampleType', 'displayOrder','groupCode', 'active'];
  public dataSource = new MatTableDataSource<LabTest>;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;

  //SampleType Url
  public testUrl = lisBaseUrl + 'get-tests';
  public testUpdateUrl = lisBaseUrl + 'updatetest'
  public testDeleteUrl = lisBaseUrl + 'labtest-delete'

  //LabDepartmentUrl
  public departmentUrl = lisBaseUrl + 'get-departments';


  constructor(public router: Router,
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    private changeDetectorRef: ChangeDetectorRef,
    public errorSnackBar: MatSnackBar) {
    super(coreApiService, paginationService, errorSnackBar, dialog);

    this.setDepartmentValidators();

  }

  ngOnInit(): void {
    this.loadDepartments();
  }

  private setDepartmentValidators() {
    this.departmentControl.valueChanges.pipe(startWith(''), debounceTime(200), pairwise()).subscribe(([preValue, currentValue]) => {
      if (preValue && typeof preValue === 'object') {
        this.departmentControl.setValue(null, { emitEvent: false });
        setMapFilterParam('department', null);
      }

      if (currentValue && typeof currentValue === 'object') {
        setMapFilterParam('department', currentValue.id);
      }
      this.pagination.filterData.next(mapParam);
    }
    );

  }

  onScroll(formField: string) {
    this.nextPageDepartment$.next();
  }

  private loadDepartments() {

    this.filteredDepartmentList = this.departmentControl?.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(filterValue => {
        if (typeof this.departmentControl.value !== 'object' || this.departmentControl.value === null) {
          let currentPage = 1;
          return this.nextPageDepartment$.pipe(
            startWith(currentPage),
            exhaustMap(_ => this.getPageableData(this.departmentUrl, currentPage, this.departmentControl?.value)),
            tap(() => currentPage++),
            takeWhile(page => !!page.length, true),
            scan((allDepartments: LabDepartment[], newDepartment) => allDepartments.concat(newDepartment), []),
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

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.changeDetectorRef.detectChanges();
    this.initPaginator();
  }

  initPaginator() {
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.constructPaginationUrl(this.testUrl);
    this.getPageableContent();
  }

  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(test: LabTest, event: MatSlideToggleChange) {
    test.active = event.checked;
    this.coreApiService.update(this.testUpdateUrl, updateUserDetailsWithoutDate(test), (containerVal: LabTest) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        test.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }

  openaddtest() {
    this.router.navigate(["preferences/tests/add-test"]);
  }


  displayDepartmentFn(department: LabDepartment): string {
    return department ? department.name : '';
  }


  public edit(test: LabTest) {
    this.router.navigate(["preferences/tests/add-test"], { state: { test } });
  }
  /**
* @description - Invoke delete record.
* @param device - Selected record to delete.
*/
  public delete(labTest: LabTest) {
    const reloadData = this.showDeleteAlertMessage(labTest, 'LabTest', this.testDeleteUrl, this.rasterInit, labTest.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

}
