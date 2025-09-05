/**
 * **************************************************************************
 *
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
import { formatDate } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import * as dayjs from 'dayjs';
import { convert24HrFormatToDate, days, dueDaysCalculate, monthAndYearFormat, monthAndYearToDate, twelveHourTimeFormat, utcDate } from '../util/validators/date-validator';


@Pipe({
  name: 'dateFormatPipe'
})
export class DateFormatPipe implements PipeTransform {

  transform(date: Date | string | null | undefined, dateFormat?: string, financialMonth?: number, is24HrFormat?: boolean,
    isConvertMonthAndYearToDate?: boolean): any {
    const locale = navigator.language ?? 'en-US';
    if (!date) {
      return;
    }
    if (financialMonth && dateFormat) {
      const startOfDay = new Date(+(date as string).split(/-| /)[0], financialMonth, 1);
      return `${formatDate(startOfDay, dateFormat, locale)} -
        ${formatDate(dayjs(startOfDay).add(11, 'months').endOf('month').toDate(), dateFormat, locale)}`;
    }
    if (dateFormat) {
      if (isConvertMonthAndYearToDate && dateFormat === monthAndYearFormat) {
        return monthAndYearToDate(date as string);
      } else if (dateFormat === days) {
        return dueDaysCalculate(date as Date);
      }
      return formatDate(is24HrFormat ? utcDate(convert24HrFormatToDate(date as string), dateFormat) : date, dateFormat, locale);

    }
    // return new Date(date).toLocaleString('ta-IN');
    return formatDate(date, twelveHourTimeFormat, locale);
  }

}
