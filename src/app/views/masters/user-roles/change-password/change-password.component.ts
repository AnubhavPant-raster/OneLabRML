import { Component, EventEmitter, HostBinding, Inject, Input, Output, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { Users } from 'src/app/supporting_files/shared/models/users';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage, showMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent {

  @HostBinding('class.full-height') fullHeight = true;
  @Input() userDataTransferObject!: Users;
  @Output() changePasswordEmitter = new EventEmitter();
  public userChangePasswordFormGroup!: FormGroup;
  public userDto!: Users;
  public updateUsersUrl = lisBaseUrl + 'update-users';
  public hideNew = true;
  public hideNewConfirm = true;
  public saveLoader = false;

  constructor(public formBuilder: FormBuilder, @Inject(MAT_DIALOG_DATA) public data: any, private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar, public dialogRef: MatDialogRef<ChangePasswordComponent>,
    private translateService: TranslateService) { }

  ngOnInit() {
    if (this.data) {
      this.userDto = JSON.parse(JSON.stringify(this.data));
    } else {
      this.userDto = this.userDataTransferObject;
    }
    this.createFormGroup();
    this.loadUserDetails();
  }

  public createFormGroup() {
    this.userChangePasswordFormGroup = this.formBuilder.group({
      username: [{ value: null, disabled: true }, Validators.required],
      newPassword: [null, Validators.required],
      confirmNewPassword: [null, Validators.required]
    }, { validators: this.checkPasswordMismatch() });
  }


  /**
 * @description - Method to set user name.
 */
  public loadUserDetails() {
    this.userName.patchValue(this.userDto.username as string);
  }

  /**
 * @description - Method to set password mismatch error dynamically.
 */
  public checkPasswordMismatch() {
    return (formGroup: FormGroup) => {
      const newPasswordControl = formGroup.get('newPassword');
      const confirmNewPasswordControl = formGroup.get('confirmNewPassword');

      if (newPasswordControl && confirmNewPasswordControl) {
        if (newPasswordControl.enabled && confirmNewPasswordControl.enabled) {
          const newPasswordValue = newPasswordControl.value;
          const confirmNewPasswordValue = confirmNewPasswordControl.value;

          if (newPasswordValue !== confirmNewPasswordValue) {
            confirmNewPasswordControl.setErrors({ passwordMismatch: true });
          } else {
            confirmNewPasswordControl.setErrors(null);
            confirmNewPasswordControl.setValidators(Validators.required);
            confirmNewPasswordControl.updateValueAndValidity({ onlySelf: true });
          }
        }
      }
    };
  }

  public updatePassword() {
    if (this.userChangePasswordFormGroup.valid && this.newPassword.value && this.confirmNewPassword.value
      && (this.newPassword.value === this.confirmNewPassword.value)) {

      var userObj = new Users();
      userObj.id = this.userDto.id;
      userObj.password = this.newPassword.value as string;
      this.saveLoader = true;

      this.coreApiService.update(this.updateUsersUrl, updateUserDetailsWithoutDate(userObj), (updatedUsers: Users) => {
        showMessage(this.matSnackBar, 'Password updated successfullly');
        if (this.userDataTransferObject) {
          this.changePasswordEmitter.emit('');
        } else {
          this.dialogRef.close(updatedUsers);
        }
        this.saveLoader = false;
      }, (error) => {
        this.saveLoader = false;
        showErrorMessage(this.matSnackBar, error.error);
      });

    }
  }

  public get newPassword(): AbstractControl {
    return this.userChangePasswordFormGroup.get('newPassword') as AbstractControl;
  }

  public get userName(): AbstractControl {
    return this.userChangePasswordFormGroup.get('username') as AbstractControl;
  }

  public get confirmNewPassword(): AbstractControl {
    return this.userChangePasswordFormGroup.get('confirmNewPassword') as AbstractControl;
  }


  /**
 * @description - Cancel dialog.
 */
  public cancel() {
    this.dialogRef.close();
  }

}
