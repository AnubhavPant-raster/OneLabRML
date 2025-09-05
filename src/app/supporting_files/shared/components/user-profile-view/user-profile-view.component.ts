/*
 * **************************************************************************
 *    CONFIDENTIAL AND PROPRIETARY
 *
 *    The source code and other information contained herein is the confidential and the exclusive property of
 *    Raster Images Pvt. Ltd. and is subject to the terms and conditions in your end user license agreement.
 *    This source code, and any other information contained herein, shall not be copied, reproduced, published,
 *    displayed or distributed, in whole or in part, in any medium, by any means, for any purpose except as
 *    expressly permitted under such license agreement.
 *
 *    Copyright Raster Images Pvt. Ltd.
 *
 *    ALL RIGHTS RESERVED
 *  **************************************************************************
 */

import { Component, OnInit, QueryList, ViewChildren, ViewEncapsulation } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ThemeService } from '../../services/theme.service';
import { HttpCoreApiService } from '../../services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth/auth.service';
import { HttpParams } from '@angular/common/http';
import { Users } from '../../models/users';
import { getDisplayName, showErrorMessage, updateUserDetailsWithoutDate } from '../../util/raster-utils';
import { lisBaseUrl } from '../../util/constants';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../models/base-entity';
import { FocusKeyManager } from '@angular/cdk/a11y';
import { FocusDirective } from '../../directives/focus-directive.directive';
import { MyErrorStateMatcher } from 'src/app/views/masters/base/error-state-matcher';
import { Config } from '../../models/config';

@Component({
  selector: 'lis-user-profile-view',
  templateUrl: './user-profile-view.component.html',
  styleUrls: ['./user-profile-view.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class UserProfileViewComponent implements OnInit {

  public view = 'Settings';
  private getUserDtoUrl = lisBaseUrl + 'get-usersbyid';
  public hexaValue!: any;
  public currentFileUpload: any;
  public user = new Users();
  public userForm!: FormGroup;
  private updateUserUrl = lisBaseUrl + 'update-users';
  private logOutUrl = lisBaseUrl + 'logout';
  public formOnSubmit = false;
  public locationName = '';
  public keyManager!: FocusKeyManager<FocusDirective>;
  public matcher = new MyErrorStateMatcher();
  @ViewChildren(FocusDirective) public focusValidators!: QueryList<FocusDirective>;

  constructor(public dialogRef: MatDialogRef<UserProfileViewComponent>,
    public themeService: ThemeService,
    public dialog: MatDialog,
    private matSnackBar: MatSnackBar,
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private coreApiService: HttpCoreApiService) {
    this.getUserDto();
    this.createFormGroup();

  }

  public createFormGroup() {
    this.userForm = this.formBuilder.group({
      username: [null, Validators.required]
    })
  }

  ngOnInit() {
    this.hexaValue = localStorage.getItem('themeColor');
    this.loadClientName();
  }

  /**
   * @description - Theme color change and update.
   * @param hexaValue - Hex code.
   */
  public colorPickerChange(hexaValue: string) {
    if (hexaValue) {
      this.themeService.updateThemeForUser(hexaValue);
      this.view = 'Settings';
    }
  }

  private getUserDto() {
    this.user.id = Number(localStorage.getItem('loggedInUser'));
    this.user.username = localStorage.getItem('username') as string;
    this.user.displayName = getDisplayName() as string;
  }

  private loadClientName() {
    const storedConfig = localStorage.getItem('appconfig');
    if (storedConfig) {
      const configArray = JSON.parse(storedConfig);
      const clientConfig = configArray.find((item: Config) => item.key === "ClientName");
      this.locationName = clientConfig ? clientConfig.value : null;
    }
  }

  public updatePassword() {
    if (this.userForm.valid && (this.userForm.get('password')?.value == (this.userForm.get('confirmPassWord')?.value))
      && this.userForm.get('password')?.value != ''
      && this.userForm.get('password')?.value != null) {
      this.formOnSubmit = true;
      Object.entries(this.userForm.value).forEach(([key, value]) => {
        const unknownKey = key as keyof Users;
        this.user[unknownKey] = value as never;
      });
      this.update();
    } else {
      this.showMessages(this.matSnackBar, 'Invalid');
    }
  }

  private update() {
    this.coreApiService.update(this.updateUserUrl, updateUserDetailsWithoutDate(this.user), (updatedUser: Users) => {
      this.formOnSubmit = false;
      this.showMessages(this.matSnackBar, 'User Password Updated successfully');
      this.view = 'Settings';
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
 * @description - Method to focus invalid field.
 */
  private focusInvalidField() {
    const index = Object.keys(this.userForm.controls).findIndex(key => this.userForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  public showMessages(matSnackBar: MatSnackBar, message: string) {
    const disMissMsec = 3000;
    return matSnackBar.open(message, 'close', {
      duration: disMissMsec,
      horizontalPosition: 'right', verticalPosition: 'top'
    });

  }

  logout() {
    this.authService.logout();
    this.dialogRef.close();
    this.themeService.applyDefaultTheme();
  }

}

