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
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpCoreApiService } from '../../services/common/http-core-api.service';
import { showErrorMessage } from '../../util/raster-utils';


@Component({
  selector: 'lis-delete-popup',
  templateUrl: './delete-popup.component.html',
  styleUrls: ['./delete-popup.component.scss']
})
export class DeletePopupComponent {

  public isDeleteSubmit!: boolean;

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<DeletePopupComponent>,
    private coreApiService: HttpCoreApiService, private matSnackBar: MatSnackBar) { }

  /**
   * @description - Method to delete the selected record.
   */
  public deleteRecord() {
    this.isDeleteSubmit = true;
    this.coreApiService.delete(`${this.data.url as string}/${this.data.selectedObject.id}`, () => {
      this.isDeleteSubmit = false;
      this.dialogRef.close();
    }, (error) => {
      this.isDeleteSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    });
  }

}
