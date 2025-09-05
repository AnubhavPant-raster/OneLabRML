import { Component, HostBinding, ViewChild, ChangeDetectorRef, Renderer2, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { AddCompanyComponent } from './add-company/add-company.component';
import { MatDialog } from '@angular/material/dialog';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { Company } from 'src/app/supporting_files/shared/models/company';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { Router } from '@angular/router';
import { FocusKeyManager } from '@angular/cdk/a11y';


@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss']
})
export class CompanyComponent extends AbstractMastersDirective implements OnInit {

  //Company Url
  public companyUrl = lisBaseUrl + 'get-clients';
  public companyUpdateUrl = lisBaseUrl + 'updateclient';
  public companyDeleteUrl = lisBaseUrl + 'company-delete';

  //Essential  Objects
  public company = new Company();
  public rasterInit!: RasterInit;
  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';
  public isActive = false;
  public isUpdate = false;

  // Apply global class for height.
  @HostBinding('class.full-height') fullHeight = true;

  public displayedColumns: string[] = ['id', 'name', 'code', 'type', 'branch', 'active'];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  public dataSource = new MatTableDataSource<Company>;

  constructor(public dialog: MatDialog,
    public router: Router,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    public errorSnackBar: MatSnackBar, public changeDetectorRef: ChangeDetectorRef,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, errorSnackBar, dialog);
  }

  ngOnInit(): void {

  }


  ngAfterViewInit() {
    this.keyManager = new FocusKeyManager(this.focusValidators).withWrap();
    super.ngAfterViewInit();
    this.initPaginator();
  }

  private initPaginator() {
    this.constructPaginationUrl(this.companyUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }

  public activeInactiveClick(company: Company, event: MatSlideToggleChange) {
    company.active = event.checked;
    this.coreApiService.update(this.companyUpdateUrl, updateUserDetailsWithoutDate(company), (containerVal: Company) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        company.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  public delete(company: Company) {
    const reloadData = this.showDeleteAlertMessage(company, 'company', this.companyDeleteUrl, this.rasterInit, company.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }


  public applyFilter(): void {
  }
  public resetFilters() {
  }


  public addOrEditBlock(addOrEditBlock: boolean, company: any) {
    if (addOrEditBlock) {
      this.isUpdate = false;
      this.company = new Company();
    } else {
      this.isUpdate = true;
      this.company = company;
    }
    this.constructDialogData();
  }
  private constructDialogData() {

    const dialogRef = this.dialog.open(AddCompanyComponent, {
      width: '800px',
      disableClose: true,
      autoFocus: false,
      data: { object: this.company },
    });
    dialogRef.afterClosed().subscribe((data) => {
      this.resetPage();
    });
  }

}
