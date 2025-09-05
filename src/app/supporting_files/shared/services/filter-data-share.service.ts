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

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FilterDataService {

  public filterDatas: any[] = [];
  private tabIndex = 0;

  /**
   * @description - Adding Filter to Array.
   */
  addFilter(value: any) {
    this.filterDatas = [value];
  }

  /**
   * @description - Removing Filter from Array.
   */
  removeFilter() {
    this.filterDatas = [];
    this.tabIndex = 0;
  }

  /**
   * @description - Getting Filters from Array.
   */
  getFilters(): any[] {
    return this.filterDatas;
  }

  /**
   * @description - Set tab index.
   * @param tabIndex - Tab index.
   */
  public setTabIndex(tabIndex: number) {
    this.tabIndex = tabIndex;
  }

  /**
   * @description - Get tab index.
   * @returns number
   */
  public getTabIndex() {
    return this.tabIndex;
  }

}
