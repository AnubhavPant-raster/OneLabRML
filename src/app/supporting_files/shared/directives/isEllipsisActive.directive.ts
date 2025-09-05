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

import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';


@Directive({
  selector: '[hisIsEllipsisActive]',
  providers: [MatTooltip]
})

export class IsEllipsisActiveDirective {

  @Input() toolTipMessage!: string;
  @Input() showMessage!: string;

  constructor(private elementRef: ElementRef, public matToolTipSelect: MatTooltip) { }

  @HostListener('mouseenter')
  public onMouseEnter(): void {
    const element = this.elementRef.nativeElement;
    if (element.offsetWidth < element.scrollWidth) {
      this.matToolTipSelect.message = (this.toolTipMessage ? this.toolTipMessage + ' | ' : '') + element.textContent;
      this.matToolTipSelect.show();
    } else if (this.showMessage) {
      this.matToolTipSelect.message = this.showMessage;
      this.matToolTipSelect.show();
    }
  }

  @HostListener('mouseleave')
  public onMouseLeave() {
    this.matToolTipSelect.hide();
  }

  isPresent(obj: any): boolean {
    return obj !== undefined && obj !== null && obj !== '';
  }

}
