import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DeletePopupComponent } from '../delete-popup/delete-popup.component';
import { HttpCoreApiService } from '../../services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { showErrorMessage, updateUserDetailsWithoutDate } from '../../util/raster-utils';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-confirmation-dialog',
  templateUrl: './confirmation-dialog.component.html',
  styleUrls: ['./confirmation-dialog.component.scss']
})
export class ConfirmationDialogComponent {

  public isCancelSubmit!: boolean;

  public confirmationForm!: FormGroup;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<DeletePopupComponent>,
    private coreApiService: HttpCoreApiService, private matSnackBar: MatSnackBar, private formBuilder: FormBuilder) {
    this.createFormGroup();
  }

  public createFormGroup() {
    this.confirmationForm = this.formBuilder.group({
      cancelReason: [null, [Validators.required]],
    });
  }


  /**
* @description - Method to delete the selected record.
*/
  public cancelRecord() {
    if (this.confirmationForm.valid) {
      this.setCancelReason();
      let params: HttpParams = new HttpParams();
      params = params.append('id', this.data.selectedObject.id);
      this.isCancelSubmit = true;
      this.coreApiService.update(this.data?.url, updateUserDetailsWithoutDate(this.data?.selectedObject), (updatedData: any) => {
        this.dialogRef.close(updatedData);
      }, (error) => {
        this.isCancelSubmit = false;
        showErrorMessage(this.matSnackBar, error);
      }, params);
    }
  }

  public setCancelReason() {
    Object.entries(this.confirmationForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof any;
      this.data.selectedObject[unknownKey] = value as never;
    });
    this.data.selectedObject.canceled = true;
  }
}
