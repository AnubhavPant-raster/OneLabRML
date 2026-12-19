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
import { Injectable } from "@angular/core";
import { HttpParams } from "@angular/common/http";
import { isPresent, isPresentString } from "../../util/raster-utils";
import { CustomHttpParameterCodecDirective } from "../../directives/custom-http-parameter-codec.directive";
import { BehaviorSubject } from "rxjs";
import { Pagination } from "../../models/page";

@Injectable({
  providedIn: "root",
})
export class PaginationService {
  // Component essential variable.
  public uniqueIdKey = "id";

  private retainedPages = new Map<
    string,
    {
      length: number;
      pageIndex: number;
      pageSize: number;
    }
  >();

  public savePageState(
    url: string,
    page: {
      length: number;
      pageIndex: number;
      pageSize: number;
    },
  ): void {
    this.retainedPages.set(url, {
      length: page.length,
      pageIndex: page.pageIndex,
      pageSize: page.pageSize,
    });
  }

  public getPageState(url: string): {
    length: number;
    pageIndex: number;
    pageSize: number;
  } | null {
    return this.retainedPages.get(url) ?? null;
  }

  public clearPageState(url: string): void {
    this.retainedPages.delete(url);
  }

  /**
   * @description - get and validate unique id from object for object duplication in the list.
   * @param selectedObject - object for unique id extraction
   */
  public extractUniqueId(selectedObject: any) {
    for (const uniqueKey in selectedObject) {
      if (uniqueKey === this.uniqueIdKey) {
        return selectedObject[uniqueKey];
      } else if (this.isUniqueIdPresent(selectedObject, uniqueKey)) {
        return selectedObject[uniqueKey].id;
      }
    }
  }

  /**
   * @description - get unique id from object.
   * @param object - object for unique id extraction
   * @param uniqueIdKey - key thats is hold the value of unique id
   * @returns
   */
  public isUniqueIdPresent(object: any, uniqueIdKey: any) {
    return (
      isPresent(object[uniqueIdKey]) &&
      isPresent(object[uniqueIdKey].id) &&
      object[uniqueIdKey].id > 0
    );
  }

  /**
   * @description - Common method to create pagination httpParams url.
   * @param pagination - Pageable object.
   * @param filterMap - Filter map params.
   * @param isNeedPagination - Is need pagination.
   * @returns
   */
  public getParams(
    pagination: Pagination,
    filterMap: Map<string, string>,
    isNeedPagination = true,
  ): HttpParams {
    let httpParams = new HttpParams({
      encoder: new CustomHttpParameterCodecDirective(),
    });
    if (isNeedPagination) {
      httpParams = httpParams.set("page", pagination.page.pageIndex.toString());
      httpParams = httpParams.set("size", pagination.page.pageSize.toString());
    }
    if (isPresent(pagination.sort) && isPresent(pagination.sort.active)) {
      httpParams = httpParams.set(
        "sort",
        `${pagination.sort.active},${pagination.sort.direction}`,
      );
    }
    if (pagination.searchColumn && isPresentString(pagination.searchValue)) {
      httpParams = httpParams.set(
        pagination.searchColumn,
        String(pagination.searchValue).trim(),
      );
    }
    if (filterMap.size > 0) {
      filterMap.forEach((value: string, key: string) => {
        httpParams = httpParams.set(key, String(value).trim());
      });
    }
    return httpParams;
  }
}
