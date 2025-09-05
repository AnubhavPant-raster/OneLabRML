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
import { Observable, interval, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { sixtyThousand } from '../util/constants';
import { timeDiffInMins } from '../util/validators/date-validator';


@Pipe({
  name: 'dashboardRefreshedTime'
})
export class DashboardRefreshedTimePipe implements PipeTransform {

  constructor() { }

  transform(lastRefreshedDate: Date | null): Observable<string> {
    return lastRefreshedDate
      ? interval(sixtyThousand).pipe(map(() => timeDiffInMins(lastRefreshedDate)))
      : of('No data available');
  }


}
