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
import { Pipe, PipeTransform } from '@angular/core';
import { FormArray } from '@angular/forms';
import { isPresent, isPresentAndHasValue, isPresentString } from '../util/raster-utils';



@Pipe({
  name: 'isPresent'
})
export class IsPresentPipe implements PipeTransform {

  transform(value: string | number | Array<any> | FormArray | null | undefined, args?: string, minCharactersToSearch?: number): boolean {
    let isPresentValue = false;
    switch (args) {
      case 'string':
        if (minCharactersToSearch && !isNaN(minCharactersToSearch)) {
          isPresentValue = (value ? String(value).trim().length : 0) >= minCharactersToSearch;
        } else {
          isPresentValue = isPresentString(value as string);
        }
        break;
      case 'object':
        isPresentValue = isPresent(value);
        break;
      case 'formArray':
        isPresentValue = (value as FormArray).controls.length > 0;
        break;
      case 'discountBy':
        // isPresentValue = value === DiscountBy.percentage;
        break;
      case 'number':
        isPresentValue = !isNaN(value as number);
        break;
      case 'space':
        isPresentValue = value === ' ';
        break;
      default:
        isPresentValue = isPresentAndHasValue(value as Array<any>) as boolean;
        break;
    }
    return isPresentValue;
  }

}
