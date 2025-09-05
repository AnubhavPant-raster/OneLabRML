import { ChangeDetectorRef, Component, HostBinding, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { FocusKeyManager } from '@angular/cdk/a11y';
import { RasterInit } from '../base/raster-init';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { BillSequence } from 'src/app/supporting_files/shared/models/bill-sequence';
import { AddBillSequenceComponent } from './add-bill-sequence/add-bill-sequence.component';

@Component({
  selector: 'app-bill-sequence',
  templateUrl: './bill-sequence.component.html',
  styleUrls: ['./bill-sequence.component.scss']
})
export class BillSequenceComponent extends AbstractMastersDirective implements OnInit {

  //BillSequence Url
  public billSequenceUrl = lisBaseUrl + 'get-billSequence';
  public billSequenceUpdateUrl = lisBaseUrl + 'add-billSequence';
  public billSequenceDeleteUrl = lisBaseUrl + 'update-billSequence';

  //Essential  Objects
  public billSequence = new BillSequence();
  public rasterInit!: RasterInit;

  // Component essential Variables
  public isFilterApplied = true;
  private defaultSearchColumn = 'searchText';
  public defaultSortColumn = 'name';

  // Apply global class for height.
  @HostBinding('class.full-height') fullHeight = true;

  public displayedColumns: string[] = ['id', 'billType', 'billPrefix', 'locationName', 'locationPrefix', 'yearPrefix', 'width', 'currentValue', 'active'];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  public dataSource = new MatTableDataSource<any>;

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
    this.constructPaginationUrl(this.billSequenceUrl);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }


  public delete(billSequence: BillSequence) {
    const reloadData = this.showDeleteAlertMessage(billSequence, 'BillSequence', this.billSequenceDeleteUrl, this.rasterInit, billSequence.name);
    reloadData.afterClosed().subscribe((data: boolean) => {
      if (data !== false) {
        this.resetPageAfterDelete();
      }
    });
  }

  public addOrEditBlock(addOrEditBlock: boolean, billSequence: any) {
    if (addOrEditBlock) {
      this.billSequence = new BillSequence();
    } else {
      this.billSequence = JSON.parse(JSON.stringify(billSequence));
    }
    this.constructDialogData();
  }


  private constructDialogData() {
    const dialogRef = this.dialog.open(AddBillSequenceComponent, {
      width: '700px',
      disableClose: true,
      autoFocus: false,
      data: { object: this.billSequence },
    });
    dialogRef.afterClosed().subscribe((data) => {
      this.resetPage();
    });
  }

}
