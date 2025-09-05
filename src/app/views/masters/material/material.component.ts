import { Component, HostBinding, ViewChild, ViewEncapsulation, OnInit, AfterViewInit, Renderer2 } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MaterialMapTestComponent } from './material-map-test/material-map-test.component';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Material } from 'src/app/supporting_files/shared/models/material';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormBuilder, FormControl } from '@angular/forms';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { LabDepartment } from 'src/app/supporting_files/shared/models/labDepartment';
import { isPresent, mapParam, setMapFilterParam, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { Observable, Subject, map, startWith } from 'rxjs';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { HttpParams } from '@angular/common/http';
import { LabMaterialTest } from 'src/app/supporting_files/shared/models/lab-material-test';
import { animate, trigger, state, style, transition } from '@angular/animations';
import { ChargeItemDialogComponent } from './charge-item-dialog/charge-item-dialog.component';

@Component({
  selector: 'app-material',
  templateUrl: './material.component.html',
  styleUrls: ['./material.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0', visibility: 'collapse' })),
      state('expanded', style({ height: '*', visibility: 'visible', overflow: 'scroll' })),
      transition('expanded <=> collapsed', animate('0ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})

export class MaterialComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  // Component essential Variables
  public material = new Material();
  public expandedMaterial: Material | null = null;
  public isUpdate = false;
  departmentControl = new FormControl();
  filteredDepartmentList!: Observable<LabDepartment[]>;
  selectedMaterialIndex: number = 0;
  mappedTestCount: number = 0;

  //Essential  Objects
  public pageable = new Page();
  public pagination = new Pagination();
  public rasterInit!: RasterInit;
  labDepartmentList: LabDepartment[] = [];

  //Css Essential variables..
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //Mat Table Variables
  public dataSource = new MatTableDataSource<Material>();
  public displayedColumns: string[] = ['id', 'name', 'code', 'type', 'active'];

  public dataSourceMapped = new MatTableDataSource<LabMaterialTest>();
  public displayedMapTestColumns: string[] = ['position', 'testName', 'sampleType', 'department'];

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;
  private materialCreateUrl = '/preferences/materials/create-material';
  // private materialUpdateUrl = '/preferences/materials/update';

  //Materials Url
  public materialUrl = lisBaseUrl + 'get-materials';
  public materialSaveUrl = lisBaseUrl + 'add-materials';
  public materialUpdateUrl = lisBaseUrl + 'updatematerial';
  public materialDeleteUrl = lisBaseUrl + 'material-delete';
  public labMaterialTestUrl = lisBaseUrl + 'get-labMaterialTestByMaterial';
  public nextPageDepartment$ = new Subject<void>();

  public typeList = [
    { key: 0, value: 'Investigation' },
    { key: 1, value: 'Others' },
  ]

  //LabDepartmentUrl
  public departmentUrl = lisBaseUrl + 'get-departments';

  constructor(public dialog: MatDialog,
    public router: Router,
    private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public errorSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, errorSnackBar, dialog);
  }

  ngOnInit(): void {
    this.setValidation(this.departmentControl);
    this.filteredDepartmentList = this.loadEntities(this.departmentControl, this.nextPageDepartment$, this.departmentUrl);
  }


  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();

  }

  initPaginator(): any {
    this.constructPaginationUrl(this.materialUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();

    this.pagination.dataList$?.subscribe((dataList: Material[]) => {
      if (dataList.length > 0) {
        this.material = dataList[0];
        this.selectedMaterialIndex = 0;
      }
    });
  }

  public materialMapTest(addOrEditBlock: boolean) {
    if (addOrEditBlock) {
      this.isUpdate = false;
    } else {
      this.isUpdate = true;
    }
    this.constructDialogData(this.material);
  }

  public constructDialogData(material: Material) {
    const dialogRef = this.dialog.open(MaterialMapTestComponent, {
      width: '60%',
      height: '60%',
      disableClose: false,
      autoFocus: false,
      data: { object: JSON.parse(JSON.stringify(material)) }
    });
    dialogRef.afterClosed().subscribe(maptest => {
      this.resetPage();
      this.pagination.lastModifiedObject = maptest;
    })
  }

  public activeInactiveClick(material: Material, event: MatSlideToggleChange) {
    material.active = event.checked;
    this.coreApiService.update(this.materialUpdateUrl, updateUserDetailsWithoutDate(material), (containerVal: Material) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        material.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }

  resetForms(): any {

  }

  public delete(material: Material) {
    const reloadData = this.showDeleteAlertMessage(material, 'material', this.materialDeleteUrl, this.rasterInit, material.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  onOptionSelected(department: LabDepartment): void {
    if (isPresent(department)) {
      setMapFilterParam('department', department.id);
    } else {
      setMapFilterParam('department', null);
    }
    this.pagination.filterData.next(mapParam);
  }

  displayDepartmentFn(department: LabDepartment): string {
    return department ? department.name : '';
  }

  tabs = ['Material Explorer'];

  public createMaterial() {
    const dialogRef = this.dialog.open(ChargeItemDialogComponent, {
      data: { object: null, isUpdate: false }, width: '900px', disableClose: true,
    });
    dialogRef.afterClosed().subscribe(chargeItem => {
      this.resetPage();
    });
  }

  public edit(material: Material) {
    const dialogRef = this.dialog.open(ChargeItemDialogComponent, {
      data: { object: material, isUpdate: true }, width: '900px', disableClose: true,
    });
    dialogRef.afterClosed().subscribe(chargeItem => {
      this.resetPage();
    });
  }

  highlight(row: any, index: number) {
    this.setSelectedMaterial(row, index);
    if (this.expandedMaterial?.id !== row?.id) {
      this.dataSourceMapped = new MatTableDataSource<LabMaterialTest>();
      this.expandedMaterial = null;
    }
  }

  viewMappedeTestDetails(row: any, index: number) {
    this.setSelectedMaterial(row, index);

    if (this.expandedMaterial?.id === row?.id) {
      this.dataSourceMapped = new MatTableDataSource<LabMaterialTest>();
      this.expandedMaterial = null;
    } else {
      this.expandedMaterial = row;

      this.loadLabMaterialTest();
    }
  }
  setSelectedMaterial(row: any, index: number) {
    this.selectedMaterialIndex = index;
    this.material = row;
  }


  public viewScreenConfigurations(element: any) {
    if (this.expandedMaterial?.id === element?.id) {
      this.expandedMaterial = null;
    } else {
      this.expandedMaterial = element;
      this.loadLabMaterialTest();
    }
  }

  loadLabMaterialTest(): any {
    let params: HttpParams = new HttpParams();
    params = params.append('labMaterialId', this.expandedMaterial?.id as number);

    this.coreApiService.getAll(this.labMaterialTestUrl, (mapppedTestList: LabMaterialTest[]) => {
      this.dataSourceMapped = mapppedTestList as any;
      this.mappedTestCount = mapppedTestList.length; // Update the count
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public getTypeList(value: number) {
    return this.typeList[value].value
  }

}
