import { AfterViewInit, ChangeDetectorRef, Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { AbstractMastersDirective } from '../../base/abstract-masters.directive';
import { Router } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { rasterValidators } from 'src/app/supporting_files/shared/util/validators/raster-validators';
import { UserGroup } from 'src/app/supporting_files/shared/models/userGroup';
import { setUserDetailsWithoutDate, showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';

@Component({
  selector: 'app-add-user-group',
  templateUrl: './add-user-group.component.html',
  styleUrls: ['./add-user-group.component.scss']
})
export class AddUserGroupComponent extends AbstractMastersDirective implements OnInit, AfterViewInit {


  public userGroupForm!: FormGroup;
  public userGroup = new UserGroup();
  public formOnSubmit = false;

  public userGroupSaveUrl = lisBaseUrl + 'add-usergroup';
  public userGroupupdateUrl = lisBaseUrl + 'update-usergroup';

  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<AddUserGroupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);
    this.createFromGroup();
    if (this.data.isUpdate) {
      this.userGroup = data.object;
      this.userGroupForm.patchValue(this.userGroup);
    }
  }
  ngOnInit(): void {

  }

  public createFromGroup() {
    this.userGroupForm = this.formBuilder.group({
      name: [null, [Validators.required, rasterValidators.noWhiteSpaceAtBeginning]]
    });

  }


  public onSubmit() {
    if (this.userGroupForm.valid) {
      this.setUserGroupDetails();
      if (this.userGroup?.id) {
        this.update()
      }
      else {
        this.save()
      }
    }
    else {
      this.focusInvalidField();
    }
  }

  private setUserGroupDetails() {
    Object.entries(this.userGroupForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof UserGroup;
      this.userGroup[unknownKey] = value as never;
    });
  }

  /**
* @description - Invoke update container.
*/
  private update() {
    this.coreApiService.update(this.userGroupupdateUrl, updateUserDetailsWithoutDate(this.userGroup), (updatedUserGroup: UserGroup) => {
      this.dialogRef.close(updatedUserGroup);
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
  * @description - Invoke adding device.
  */
  private save() {
    this.coreApiService.save(this.userGroupSaveUrl, setUserDetailsWithoutDate(this.userGroup), (addedUserGroup: UserGroup) => {
      this.dialogRef.close(addedUserGroup);
    }, (error) => {
      this.formOnSubmit = false;
      this.changeDetectorRef.markForCheck(); // DOM change detection not working so added
      showErrorMessage(this.matSnackBar, error);
    });
  }


  /**
   * @description - Method to focus invalid field.
   */
  private focusInvalidField() {
    const index = Object.keys(this.userGroupForm.controls).findIndex(key => this.userGroupForm.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }

}
