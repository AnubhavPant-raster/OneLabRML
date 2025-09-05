/**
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


import * as dayjs from 'dayjs';
import { DD_MM_YYYY_HH_MM_SS } from '../constants';

export const dateFormat = 'DD/MM/YYYY';
export const twelveHourTimeFormat = 'dd/MM/yy hh:mm a';
export const dateAndTimeFormat = 'dd/MM/yyyy hh:mm a';
export const exportFileDateFormat = 'YYYYMMDDTHH:mm:ss';
export const desktopHisDateFormat = 'YYYY-MM-DD HH:mm:ss';
export const monthAndYearFormat = 'MM/yy';
export const days = 'days';
export const day = 'dd';
export const month = 'MM';
export const year = 'yyyy';

// Date util
export const today = () => new Date();
export const yesterDay = () => dayjs(new Date()).add(-1, 'days').toDate();
export const thisWeek = () => dayjs().startOf('week').toDate();
export const thisMonth = () => dayjs().startOf('month').toDate();
export const nextMonthStartDate = () => dayjs().endOf('month').add(1, 'day').toDate();
export const nextMonthEndDate = () => dayjs().endOf('month').add(1, 'day').endOf('month').toDate();
export const nextThreeMonthEndDate = () => dayjs().endOf('month').add(3, 'month').endOf('month').toDate();
export const nextSixMonthEndDate = () => dayjs().endOf('month').add(6, 'month').endOf('month').toDate();
export const lastThirtyDays = () => dayjs().subtract(30, 'days').toDate();
export const lastSixtyDays = () => dayjs().subtract(60, 'days').toDate();
export const lastNintyDays = () => dayjs().subtract(90, 'days').toDate();
export const lastMonthStartDate = () => dayjs().subtract(1, 'month').startOf('month').toDate();
export const lastMonthEndDate = () => dayjs().subtract(1, 'month').endOf('month').toDate();
export const lastThreeMonth = () => dayjs().subtract(3, 'month').toDate();
export const nextThreeMonth = () => dayjs().add(3, 'month').toDate();
export const lastSixMonth = () => dayjs().subtract(6, 'month').toDate();
export const lastNineMonth = () => dayjs().subtract(9, 'month').toDate();
export const lastOneYear = () => dayjs().subtract(1, 'year').toDate();
export const nextSixMonth = () => dayjs().add(6, 'month').toDate();
export const thisYear = () => dayjs().startOf('year').toDate();
export const endOfThisMonth = () => dayjs().endOf('month').toDate();
export const endOfThisYear = () => dayjs().endOf('year').toDate();
export const lastWeekStartDate = () => dayjs().subtract(1, 'week').startOf('week').toDate();
export const lastWeekEndDate = () => dayjs().subtract(1, 'week').endOf('week').toDate();
export const endOfThisWeek = () => dayjs().endOf('week').toDate();
export const startOfLastYear = () => dayjs().subtract(1, 'year').startOf('year').toDate();
export const endOfLastYear = () => dayjs().subtract(1, 'year').endOf('year').toDate();


// create our custom date format that we want.
export const customDateFormats = {
  parse: {
    dateInput: dateFormat,
  },
  display: {
    dateInput: dateFormat,
    monthYearLabel: 'MMM Y',
    monthYearA11yLabel: 'MMM Y',
  },
};



/**
 * @description - Get start of day for the given date object in local time.
 * @param date - Date object (optional, defaults to current date if not provided)
 * @returns Formatted date and time string in 'YYYY-MM-DD HH:mm:ss' format.
 */
export const getStartOfDay = (date: Date = new Date()): string => {
  const startOfDay = dayjs(date).startOf('day').format('YYYY-MM-DD HH:mm:ss');
  return startOfDay;
};



/**
 * @description - Get end of day for the given date object in local time.
 * @param date - Date object (optional, defaults to current date if not provided)
 * @returns Formatted date and time string in 'YYYY-MM-DD HH:mm:ss' format.
 */
export const getEndOfDay = (date: Date = new Date()): string => {
  const endOfDay = dayjs(date).endOf('day').format('YYYY-MM-DD HH:mm:ss');
  return endOfDay;
};



// THis method for utc timing  
// /**
//  * @description - Get start of day for the given date object.
//  * @param date - Date object
//  */
// export const getStartOfDay = (date: Date) => {
//   if (date) {
//     date.setHours(0, 0, 0, 0);
//     return date.toISOString();
//   }
//   const startOfDate = new Date();
//   startOfDate.setHours(0, 0, 0, 0);
//   return startOfDate.toISOString();
// };

// /**
//  * @description -  Get end of day for the given date object..
//  * @param date - Date object
//  */
// export const getEndOfDay = (date: Date) => {
//   if (date) {
//     date.setHours(23, 59, 59, 59);
//     return date.toISOString();
//   }
//   const endOfDate = new Date();
//   endOfDate.setHours(23, 59, 59, 59);
//   return endOfDate.toISOString();
// };

/**
 * @description - Month to date.
 * @param monthAndYear - Month of the year.
 * @returns date
 */
export const monthAndYearToDate = (monthAndYear: string): string => {
  const [month, year] = monthAndYear.split('/');
  const splitYear = Number(`20${year}`);
  const splitMonth = Number(month) - 1;
  let date = dayjs().year(splitYear).month(splitMonth);
  date = date.endOf('month');
  const endDate = date.toDate();

  return getEndOfDay(endDate);
};


export const timeDiffInMins = (date: Date) => {
  const createdTime = dayjs(date);
  const timeNow = dayjs(); // Current time
  const secDiff = timeNow.diff(createdTime, 'seconds');

  const hrs = Math.floor(secDiff / 3600); // Hours
  const minutes = Math.floor((secDiff % 3600) / 60); // Minutes

  return `Last updated ${hrs > 0 ? `${hrs} hour${hrs !== 1 ? 's' : ''} ` : ''} 
    ${minutes > 0 ? `${minutes} minute${minutes !== 1 ? 's' : ''} ` : 'just now'} ago`;
};

export const dueDaysCalculate = (date: Date): number => {
  const today = dayjs();
  const targetDate = dayjs(date);
  return targetDate.diff(today, 'days');
};

export const convert24HrFormatToDate = (time: string): Date => {
  return dayjs(time, 'HH:mm').toDate();
};


export const utcDate = (date: Date, format: string, isSetCurrentTime = false): Date => {
  let resultDate = dayjs(date, format);

  if (isSetCurrentTime) {
    const now = new Date();
    resultDate = resultDate.set('hour', now.getHours())
      .set('minute', now.getMinutes())
      .set('second', now.getSeconds())
      .set('millisecond', now.getMilliseconds());
  }

  const utcDate = new Date(Date.UTC(
    resultDate.year(),
    resultDate.month() - 1,
    resultDate.date(),
    resultDate.hour(),
    resultDate.minute(),
    resultDate.second(),
    resultDate.millisecond()
  ));

  return utcDate;
};

export const utcToLocalDate = (date: Date, format: string, isSetCurrentTime = false): Date => {
  // Parse the input date (assumed to be in UTC)
  let resultDate = dayjs(date, format); // Ensure the date is treated as UTC

  if (isSetCurrentTime) {
    const now = new Date();
    resultDate = resultDate.set('hour', now.getHours())
      .set('minute', now.getMinutes())
      .set('second', now.getSeconds())
      .set('millisecond', now.getMilliseconds());
  }

  // Convert the UTC date to local time
  const localDate = new Date(
    resultDate.year(),
    resultDate.month(),
    resultDate.date(),
    resultDate.hour(),
    resultDate.minute(),
    resultDate.second(),
    resultDate.millisecond()
  );

  return localDate;
};

