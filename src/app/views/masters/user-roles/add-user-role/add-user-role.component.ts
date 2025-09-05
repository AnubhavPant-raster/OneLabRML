import { AfterViewInit, ChangeDetectorRef, Component, HostBinding, Inject, OnInit, Renderer2 } from '@angular/core';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { Router } from '@angular/router';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Users } from 'src/app/supporting_files/shared/models/users';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';
import { UserGroup } from 'src/app/supporting_files/shared/models/userGroup';
import { lisBaseUrl, validationIntConstants } from 'src/app/supporting_files/shared/util/constants';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { isPresentAndHasValue } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';
import { isPresent } from 'src/app/app.component';
import { Observable, Subject } from 'rxjs';
import { LabDepartment } from 'src/app/supporting_files/shared/models/labDepartment';
import { MyErrorStateMatcher } from '../../base/error-state-matcher';

@Component({
  selector: 'app-add-user-role',
  templateUrl: './add-user-role.component.html',
  styleUrls: ['./add-user-role.component.scss']
  

})
export class AddUserRoleComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {

  @HostBinding('class.full-height') fullHeight = true;
  public usersForm!: FormGroup;
  public users = new Users();
  public userGroupList!: UserGroup[];
  public formOnSubmit = false;
  public matcher = new MyErrorStateMatcher();
  errorMessage: string | null = null;

  public getUserGroupUrl = lisBaseUrl + 'get-usergroup';
  public saveUsersUrl = lisBaseUrl + 'add-users';
  public updateUsersUrl = lisBaseUrl + 'update-users';
  public departmentUrl = lisBaseUrl + 'get-departments';

  public filteredDepartments$!: Observable<LabDepartment[]>;
  public nextPageDepartments$ = new Subject<void>();

  public imageFile!: any;
  imageSrc: string = '';


  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<AddUserRoleComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);
    this.createFormGroup();
    this.setValidation(this.department);
    if (this.data.isUpdate) {
      this.users = data.object;
      this.usersForm.patchValue(this.users);
      this.password.setValue('');
      this.repassword.setValue('');
      this.userName.disable();
      if (this.users.signatureImage != null &&
        this.users.signatureImage.length > 0) {
        this.imageSrc = 'data:image/png;base64,' + this.users.signatureImage;
      }
    }
  }

  ngOnInit(): void {
    this.loadUserGroups();
    this.confirmPasswordValidator();
    this.filteredDepartments$ = this.loadEntities(this.department, this.nextPageDepartments$, this.departmentUrl);

  }

  public objectComparator(selectedObj: any, listOfObj: any): boolean {
    return selectedObj &&
      listOfObj ? selectedObj.id === listOfObj.id : selectedObj === listOfObj;
  }

  public loadUserGroups() {
    this.coreApiService.getAll(this.getUserGroupUrl, (userGroup: UserGroup[]) => {
      this.userGroupList = userGroup;
    }, (error) => {

      showErrorMessage(this.matSnackBar, error);
    }
    )
  }

  public createFormGroup() {
    this.usersForm = this.formBuilder.group({
      username: [null, [Validators.required, Validators.minLength(validationIntConstants['minLength2']),
      Validators.maxLength(validationIntConstants['maxLength50']),
      rasterValidators.noWhiteSpaceAtBeginning,
      rasterValidators.noDotAtBeginning]],
      displayName: [null, [Validators.required]],
      password: [null, [Validators.required]],
      rePassword: [null, [Validators.required]],
      usergroup: [null, [Validators.required]],
      department: [null, [Validators.required]],
      active: null,
      signatureImage: [null]

    });
  }


  /* onFileChange(event: any): void {
     this.imageFile = event.target.files[0];
     const allowedExtensions = ['jpeg', 'jpg', 'png'];
     const fileExtension = this.imageFile.name.split('.').pop()?.toLowerCase();
 
     if (fileExtension && allowedExtensions.includes(fileExtension)) {
 
       this.usersForm.patchValue({
         signatureImage: this.imageFile
       });
       this.usersForm.get('signatureImage')!.updateValueAndValidity();
 
       // Display image preview
       const reader = new FileReader();
       reader.onload = () => {
         this.imageSrc = reader.result as string;
       };
       reader.readAsDataURL(this.imageFile);
     }
   }*/

  onFileChange(event: any): void {
    this.imageFile = event.target.files[0];

    const allowedExtensions = ['jpeg', 'jpg', 'png'];
    const fileExtension = this.imageFile.name.split('.').pop()?.toLowerCase();

    if (fileExtension && allowedExtensions.includes(fileExtension)) {
      const reader = new FileReader();

      reader.onload = () => {
        const img = new Image();
        img.src = reader.result as string;

        img.onload = () => {
          const width = img.width;
          const height = img.height;

          // Validate resolution
          const maxWidth = 150;
          const maxHeight = 100;

          if (width > maxWidth || height > maxHeight) {
            alert(
              `Invalid resolution: ${width}x${height}. Allowed resolution is ${maxWidth}x${maxHeight} pixels.`
            );
            return;
          }

          // If resolution is valid, update the form control
          this.usersForm.patchValue({
            signatureImage: this.imageFile,
          });
          this.usersForm.get('signatureImage')!.updateValueAndValidity();

          // Display image preview
          this.imageSrc = reader.result as string;
        };

        img.onerror = () => {
          alert('Invalid image file. Please upload a valid image.');
        };
      };

      reader.readAsDataURL(this.imageFile);
    } else {
      alert('Invalid file format. Only JPEG, JPG, and PNG are allowed.');
    }
  }


  public clearImageField() {
    this.imageSrc = '';
    this.imageFile = null
    this.usersForm.patchValue({
      containerImage: ''
    });

    this.usersForm.get('containerImage')!.updateValueAndValidity();
    // Clear the input file value manually
    const fileInput = document.getElementById('file') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }

  }

  onSubmit() {
    this.clearUserGroupValidators();
    if (this.usersForm.valid) {
      this.setUserGroupDetails();
      if (this.users?.id) {
        this.updateUser()
      }
      else {
        this.createUser()
      }
    }
  }

  private setUserGroupDetails() {
    this.users.username = (this.userName?.value as string) ? this.userName.value.trim() : null;
    this.users.displayName = this.displayName?.value as string;
    this.users.usergroup = this.userGroup.value;
    this.users.password = (this.password?.value as string) ? this.password.value.trim() : null;
    this.users.department = this.department.value;

    if (this.imageSrc != '' || this.imageFile != null) {
      const base64Data = this.imageSrc.split(',')[1];
      const binaryString = atob(base64Data);
      const byteArray = new Uint8Array(binaryString.length);

      for (let i = 0; i < binaryString.length; i++) {
        byteArray[i] = binaryString.charCodeAt(i);
      }
      const numericArray = Array.from(byteArray);
      this.users.signatureImage = numericArray;
    } else {
      this.users.signatureImage = []
    }
  }

  /**
  * @description - Method to confirm password.
  */
  public confirmPasswordValidator() {
    this.repassword.valueChanges.subscribe((value) => {
      if (isPresent(value)) {
        if (value !== this.password.value) {
          this.repassword.setErrors({
            confirmPasswordValidator: true
          });
        }
      }
    });
  }


  /**
* @description - Invoke update container.
*/
  private updateUser() {
    this.coreApiService.update(this.updateUsersUrl, updateUserDetailsWithoutDate(this.users), (updatedUsers: Users) => {
      this.dialogRef.close(updatedUsers);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error.error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private createUser() {
    this.coreApiService.save(this.saveUsersUrl, setUserDetailsWithoutDate(this.users), (addedUsers: Users) => {
      this.dialogRef.close(addedUsers);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error.error);
    });
  }

  onScrollControl() {
    this.nextPageDepartments$.next();
  }


  /**
   * @description - Method to focus invalid field.
   */
  private focusInvalidField() {
    const index = Object.keys(this.usersForm.controls).findIndex(key => this.usersForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }


  public get password(): AbstractControl {
    return this.usersForm.get('password') as AbstractControl;
  }

  public get repassword(): AbstractControl {
    return this.usersForm.get('rePassword') as AbstractControl;
  }

  public get userName(): AbstractControl {
    return this.usersForm.get('username') as AbstractControl;
  }

  public get displayName(): AbstractControl {
    return this.usersForm.get('displayName') as AbstractControl;
  }

  public get userGroup(): AbstractControl {
    return this.usersForm.get('usergroup') as AbstractControl;
  }

  public get department(): AbstractControl {
    return this.usersForm.get('department') as AbstractControl;
  }


  public displayDepartmentFn(department: LabDepartment): string {
    return department ? department.name : '';
  }

  /**
  * @description - Method to clear user group validators.
  */
  private clearUserGroupValidators() {

    if (this.users?.id) {
      this.clearValidators(this.password);
      this.clearValidators(this.repassword);
    }
  }


  /**
  * @description - Method to clear validators.
  * @param formFieldControl
  */
  private clearValidators(formFieldControl: AbstractControl) {
    formFieldControl.clearValidators();
    formFieldControl.updateValueAndValidity();
  }

}
