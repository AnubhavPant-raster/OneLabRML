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
import { MatSort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';

export class CombineFilterData {

  private _searchText!: string;
  private _filterData: any;
  private _matSort!: MatSort;
  private _pageEvent!: PageEvent;
  private _reportData: any;

  /**
   * Getter searchText
   *
   * @return
   */
  public get searchText(): string {
    return this._searchText;
  }

  /**
   * Setter searchText
   *
   * @param value
   */
  public set searchText(value: string) {
    this._searchText = value;
  }

  /**
   * Getter filterData
   *
   * @return
   */
  public get filterData(): any {
    return this._filterData;
  }

  /**
   * Setter filterData
   *
   * @param value
   */
  public set filterData(value: any) {
    this._filterData = value;
  }

  /**
   * Getter matSort
   *
   * @return
   */
  public get matSort(): MatSort {
    return this._matSort;
  }

  /**
   * Setter matSort
   *
   * @param value
   */
  public set matSort(value: MatSort) {
    this._matSort = value;
  }

  /**
   * Getter pageEvent
   *
   * @return
   */
  public get pageEvent(): PageEvent {
    return this._pageEvent;
  }

  /**
   * Setter pageEvent
   *
   * @param value
   */
  public set pageEvent(value: PageEvent) {
    this._pageEvent = value;
  }

  /**
   * Getter reportData
   *
   * @return
   */
  public get reportData(): any {
    return this._reportData;
  }

  /**
   * Setter reportData
   *
   * @param value
   */
  public set reportData(value: any) {
    this._reportData = value;
  }

  /** @description - Method to customizes JSON stringification behavior. */
  toJSON() {
    return {
      searchText: this.searchText,
      filterData: this.filterData,
      matSort: this.matSort,
      pageEvent: this.pageEvent,
      reportData: this.reportData
    };
  }

}
