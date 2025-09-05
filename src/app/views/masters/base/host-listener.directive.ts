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

import { Directive, HostListener, EventEmitter, Output } from '@angular/core';

@Directive({
  selector: '[lisHostListener]'
})
export class HostListenerDirective {
  @Output() valueEmit = new EventEmitter();
  private count = 0;
  constructor() { }

  @HostListener('document:click', ['$event'])
  documentClick(event?: any) {
    this.count = 0;
    var path = event.path || (event.composedPath && event.composedPath());
    for (const iterator of path) {
      if (iterator.className === 'pms-special-container' ||
        iterator.className === 'mat-option ng-star-inserted mat-active mat-selected' ||
        iterator.className === 'cdk-overlay-container') {
        break;
      } else {
        this.count++;
      }
    }
    if (this.count === path.length) {
      this.valueEmit.emit(false);
    }
  }

}
