import { Component, ViewChild, HostBinding, ViewEncapsulation, OnInit, ChangeDetectorRef, AfterViewInit, Input } from '@angular/core';
import { FormControl, NgForm } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { AddDoctorsComponent } from './add-doctors/add-doctors.component';
import { Designation } from 'src/app/supporting_files/shared/models/designation';
import { Doctor } from 'src/app/supporting_files/shared/models/doctor';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { RasterInit } from '../base/raster-init';
import { ProgressBarMode } from '@angular/material/progress-bar';



@Component({
  selector: 'app-doctor',
  templateUrl: './doctor.component.html',
  styleUrls: ['./doctor.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class DoctorComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  // Initialising Doctor model
  public doctor = new Doctor();


  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'fullName';
  public isActive = false;
  public isUpdate = false;

  // Apply global class for height.
  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;


  //Mat Table Esssentials Component
  public displayedColumns: string[] = ['id', 'doctor', 'code', 'speciality', 'type', 'contact', 'active'];
  public dataSource = new MatTableDataSource<Doctor>;


  //Essential  Objects
  public pageable = new Page();
  public pagination = new Pagination();
  public rasterInit!: RasterInit;


  //Doctor Url
  public doctorUrl = lisBaseUrl + 'get-doctors';

  constructor(public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public errorSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    private changeDetectorRef: ChangeDetectorRef) {
    super(coreApiService, paginationService, errorSnackBar)
  }


  ngOnInit() { }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.changeDetectorRef.detectChanges();
    this.initPaginator();
  }




  public saveOrUpdateDoctorDialog(addOrEditBlock: boolean, doctor: any): any {
    if (addOrEditBlock) {
      this.isUpdate = false;
      this.doctor = new Doctor();
    } else {
      this.isUpdate = true;
      this.doctor = doctor;
    }
    this.constructDialogData();
  }

  public constructDialogData() {
    const dialogRef = this.dialog.open(AddDoctorsComponent, {
      width: '900px',
      disableClose: true,
      autoFocus: false,
      data: { object: this.doctor },
    });
    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        this.resetPage();
      }
    });
  }

  public toggleFilter() {
    this.isActive = !this.isActive;
  }

  public showLoaderForPagination(): void {
  }

  public applyFilter() {
  }

  public resetFilters() {
    this.isFilterApplied = true;
    this.isActive = false;
  }

  private initPaginator() {
    this.constructPaginationUrl(this.doctorUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }

}
