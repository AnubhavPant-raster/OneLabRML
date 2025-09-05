import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractMastersDirective } from '../base/abstract-masters.directive';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder } from '@angular/forms';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { isPresentAndHasValue } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';
import { showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { UserGroup } from 'src/app/supporting_files/shared/models/userGroup';
import { MatTableDataSource } from '@angular/material/table';
import { HttpParams } from '@angular/common/http';
import { AddUserGroupComponent } from './add-user-group/add-user-group.component';

@Component({
  selector: 'app-user-group',
  templateUrl: './user-group.component.html',
  styleUrls: ['./user-group.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class UserGroupComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  @HostBinding('class.full-height') fullHeight = true;
  public userGroupList = new MatTableDataSource<UserGroup>;
  public roleList = new MatTableDataSource<any>;
  public dataSource2 = [];
  public roleLoading: boolean = false;

  public userGroupUrl = lisBaseUrl + 'get-usergroup';
  public userRoleUrl = lisBaseUrl + 'get-user-group-role';
  public userRoleUpdateUrl = lisBaseUrl + 'add-user-group-role';
  public getUsersUrl = lisBaseUrl + 'get-usersByUsergroupId';

  public selectedRackIndex = 0;
  public selectedUserGroup = new UserGroup();

  displayedColumns: string[] = ['name'];
  displayedColumns1: string[] = ['#', 'role', 'allow'];
  displayedColumns2: string[] = ['#', 'name'];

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
    this.loadUserGroups();
  }

  private loadUserGroups() {
    this.coreApiService.getAll(this.userGroupUrl, (userGroup: UserGroup[]) => {
      if (isPresentAndHasValue(userGroup)) {
        this.userGroupList = userGroup as any;
        this.selectedRackIndex = 0;
        this.selectedUserGroup = userGroup[0];
        this.loadUserRoles(this.selectedUserGroup.id);
        this.loadUsers(this.selectedUserGroup.id);
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }
    )
  };


  private loadUserRoles(id: number) {
    this.roleLoading = true;
    let params: HttpParams = new HttpParams();
    params = params.append('userGroupId', id);

    this.coreApiService.getAll(this.userRoleUrl, (role: any) => {
      if (isPresentAndHasValue(role)) {
        this.roleList = role as any;
        this.scrollRef.scrollTo({ top: 0, left: 0 });
      }
      this.roleLoading = false;
    }, (error) => {

      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  };


  public onUserGroupRowClick(selectedRow: any, index: any) {
    this.selectedRackIndex = index;
    this.selectedUserGroup = selectedRow;
    this.loadUserRoles(this.selectedUserGroup.id);
    this.loadUsers(this.selectedUserGroup.id);
  }



  public saveRoles() {
    this.coreApiService.save(this.userRoleUpdateUrl, updateUserDetailsWithoutDate(this.roleList), (data: any) => {
      this.showMessages(this.matSnackBar, 'Roles Updated Successfully..');
      this.loadUserGroups();
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    });
  }


  onAllowChange(element: any, checked: boolean) {
    element.allow = checked;
  }


  addUserGroup() {
    const dialogRef = this.dialog.open(AddUserGroupComponent, {
      data: { name: 'User' }, width: '300px'
    });
    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        this.loadUserGroups();
      }
    });
  }

  editUserGroup() {
    const dialogRef = this.dialog.open(AddUserGroupComponent, {
      data: { name: 'User', object: this.selectedUserGroup, isUpdate: true }, width: '300px'
    });
    dialogRef.afterClosed().subscribe((data) => {
      if (data) {
        this.loadUserGroups();
      }
    });
  }

  public loadUsers(id: number) {
    let params: HttpParams = new HttpParams();
    params = params.append('id', id);

    this.coreApiService.getAll(this.getUsersUrl, (users: any) => {
      if (isPresentAndHasValue(users)) {
        this.dataSource2 = users;
      } else {
        this.dataSource2 = [];
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }



}
