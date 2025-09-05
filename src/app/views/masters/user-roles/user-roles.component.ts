import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { AddUserRoleComponent } from './add-user-role/add-user-role.component';
import { MatDialog } from '@angular/material/dialog';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { MatTableDataSource } from '@angular/material/table';
import { Users } from 'src/app/supporting_files/shared/models/users';
import { setDialogConfig, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { Page, Pagination } from 'src/app/supporting_files/shared/models/page';
import { RasterInit } from '../base/raster-init';
import { MatPaginator } from '@angular/material/paginator';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { isPresent } from 'src/app/app.component';

@Component({
  selector: 'app-user-roles',
  templateUrl: './user-roles.component.html',
  styleUrls: ['./user-roles.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class UserRolesComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  public getUsers = lisBaseUrl + 'get-users';
  private defaultSearchColumn = 'searchText';
  public updateUsersUrl = lisBaseUrl + 'update-users';
  public defaultSortColumn = 'name';
  public rasterInit!: RasterInit;

  public userGroupList = new MatTableDataSource<Users>;
  public selectedRackIndex = 0;
  public selectedUser = new Users();

  displayedColumns: string[] = ['id', 'name', 'usergroup', 'active'];
  displayedColumns1: string[] = ['name', 'allow'];
  displayedColumns2: string[] = ['name', 'active'];

  dataSource1 = [
    { name: 'Reproductive Biology', allow: true }
  ];
  dataSource2 = [
    { name: 'admin', active: true },
    { name: 'data_entry_operator', active: true },
    { name: 'service', active: true },
    { name: 'technician', active: true }
  ];
  constructor(public router: Router,
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    private paginationService: PaginationService,
    private changeDetectorRef: ChangeDetectorRef,
    public errorSnackBar: MatSnackBar) {
    super(coreApiService, paginationService, errorSnackBar, dialog);

  }
  ngOnInit(): void {

  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }



  public changePassword(userDto?: Users) {
    const data = userDto ? Object.assign({}, userDto) : null;
    const dialogRef = this.dialog.open(ChangePasswordComponent, setDialogConfig(JSON.parse(JSON.stringify(data)), '400px', 'changePassword', false));
    dialogRef.afterClosed().subscribe(receivedData => {
      if (isPresent(receivedData)) {
        this.resetPage();
      }
    });
  }



  /**
* @description - Change detect of toggle.
* @param container - Selected container.
* @param event - Invoked when change event.
*/
  public activeInactiveClick(users: Users, event: MatSlideToggleChange) {
    users.active = event.checked;
    const user = new Users();
    user.id = users.id;
    user.active = event.checked;
    this.coreApiService.update(this.updateUsersUrl, updateUserDetailsWithoutDate(user), (containerVal: Users) => {
      this.resetPage();
    }, (error) => {
      if (!event.checked) {
        event.source.checked = true;
        users.active = true;
      }
      showErrorMessage(this.matSnackBar, error);
    });
  }


  addUserRole(): void {
    const dialogRef = this.dialog.open(AddUserRoleComponent, {
      data: { name: 'User' }, width: '400px', disableClose: true,
    });
    dialogRef.afterClosed().subscribe((data) => {
      this.resetPage();
    });
  }

  edit(data: Users) {
    const dialogRef = this.dialog.open(AddUserRoleComponent, {
      data: { object: data, isUpdate: true }, width: '600px', disableClose: true,
    });
    dialogRef.afterClosed().subscribe((data) => {
      this.resetPage();
    });
  }


  public onUserRowClick(selectedRow: any, index: any) {
    this.selectedRackIndex = index;
    this.selectedUser = selectedRow;
  }


  initPaginator(): any {
    this.constructPaginationUrl(this.getUsers);
    this.pagination.searchColumn = this.defaultSearchColumn;
    this.pagination.activeColumn = this.defaultSortColumn;
    this.getPageableContent();
  }

}
