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

import { Directive, ElementRef, Input, HostListener } from '@angular/core';
import { FocusableOption } from '@angular/cdk/a11y';
import { isPresent } from '../util/raster-utils';
import { MatSelect } from '@angular/material/select';
import { MatInput } from '@angular/material/input';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatRadioButton } from '@angular/material/radio';
import { MatButton } from '@angular/material/button';

@Directive({
  selector: '[lisFocusDirective]'
})
export class FocusDirective implements FocusableOption {

  @Input() inputRef!: boolean;
  @Input() isRequiredRef!: MatSelect | MatInput | MatCheckbox | MatButton;
  @Input() radioViewChild!: MatRadioButton;
  @Input() checkBoxViewChild!: MatCheckbox;
  @Input() selectInputValue!: boolean;

  constructor(private element: ElementRef) { }

  @HostListener('mouseup', ['$event'])
  @HostListener('focus', ['$event'])
  onClick(event: KeyboardEvent | MouseEvent | FocusEvent) {
    const htmlInputElement = event.target as HTMLInputElement;
    if (htmlInputElement instanceof HTMLInputElement) {
      htmlInputElement.focus();
      htmlInputElement.select();
    }
  }

  /**
   * @description - Select input box values while click input field.
   * @param event - Keyboard event.
   */
  @HostListener('click', ['$event'])
  selectInputBox(event: KeyboardEvent | MouseEvent) {
    const htmlInputElement = event.target as HTMLInputElement;
    if (this.selectInputValue && htmlInputElement instanceof HTMLInputElement) {
      htmlInputElement.selectionStart = 1;
      htmlInputElement.select();
    }
  }

  focus() {
    if (!this.isRequiredRef) {
      this.element.nativeElement.focus();
    }
    if (isPresent(this.radioViewChild)) {
      this.radioViewChild.focus();
    } else if (isPresent(this.checkBoxViewChild)) {
      this.checkBoxViewChild.focus();
    }
  }

}
