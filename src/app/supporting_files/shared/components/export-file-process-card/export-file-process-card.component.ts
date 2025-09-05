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
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'pharma-export-file-process-card',
  templateUrl: './export-file-process-card.component.html',
  styleUrls: ['./export-file-process-card.component.scss']
})
export class ExportFileProcessCardComponent {

  @Input() message = 'Processing File , Please Wait';
  @Input() exportCancelNeeded = true;
  @Output() unSubscribeExportExcel = new EventEmitter<boolean>();

  /**
   * @description - Cancel export excel.
   */
  public cancelExportExcel() {
    this.unSubscribeExportExcel.emit(false);
  }

}
