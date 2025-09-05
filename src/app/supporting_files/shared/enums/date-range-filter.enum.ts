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

export enum DateRangeFilter {
  today = 'Today',
  yesterDay = 'Yesterday',
  thisWeek = 'This week',
  lastWeek = 'Last week',
  thisMonth = 'This month',
  lastMonth = 'Last month',
  lastThreeMonth = 'Last 3 month',
  lastSixMonth = 'Last 6 month',
  lastYear = 'Last year',
  thisYear = 'This year',
  financialYear = 'Financial Year',
  custom = 'Custom'
}

// export enum HistoryDateRangeFilter {
//   today = 'Today',
//   yesterDay = 'Yesterday',
//   thisWeek = 'This week',
//   thisMonth = 'This month',
//   lastThirtyDays = 'Last 30 days',
//   lastSixtyDays = 'Last 60 days',
//   lastNintyDays = 'Last 90 days',
//   lastThreeMonth = 'Last 3 month',
//   lastSixMonth = 'Last 6 month',
//   thisYear = 'This year',
//   financialYear = 'Financial Year',
//   custom = 'Custom'
// }

export enum StockDateRangeFilter {
  today = 'Today',
  yesterDay = 'Yesterday',
  thisWeek = 'This week',
  lastWeek = 'Last week',
  thisMonth = 'This month',
  lastMonth = 'Last month',
  thirtyDays = '30 days',
  sixtyDays = '60 days',
  nintyDays = '90 days',
  threeMonth = '3 months',
  sixMonth = '6 months',
  thisYear = 'This year',
  financialYear = 'Financial Year',
  custom = 'Custom'
}

export enum ShortExpiryStock {
  thisMonth = 'This month',
  lastMonth = 'Last month',
  nextMonth = 'Next month',
  nextThreeMonth = 'Next 3 months',
  nextSixMonth = 'Next 6 months',
  thisYear = 'This year',
  custom = 'Custom'
}
