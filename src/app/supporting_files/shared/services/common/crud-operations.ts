/*******************************************************************************
~    CONFIDENTIAL AND PROPRIETARY
~
~    The source code and other information contained herein is the confidential and the exclusive property of
~    Raster Images Pvt. Ltd. and is subject to the terms and conditions in your end user license agreement.
~    This source code, and any other information contained herein, shall not be copied, reproduced, published,
~    displayed or distributed, in whole or in part, in any medium, by any means, for any purpose except as
~    expressly permitted under such license agreement.
~
~    Copyright Raster Images Pvt. Ltd.
~
~    ALL RIGHTS RESERVED
~  *******************************************************************************/


import { BaseEntity } from '../../models/base-entity';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';

export interface CrudOperations {

  getAll<T extends BaseEntity>(url: string, callback: (dataList: T[]) => void, errorCallback: (error: HttpErrorResponse) => void,
    params?: HttpParams): any;

  getOne<T extends BaseEntity>(url: string, callback: (data: T) => void, errorCallback: (error: HttpErrorResponse) => void): any;

  save<T extends BaseEntity>(url: string, receivedObject: T, callback: (data: T) => void,
    errorCallback: (error: HttpErrorResponse) => void): any;

  update<T extends BaseEntity>(url: string, receivedObject: T, callback: (data: T) => void,
    errorCallback: (error: HttpErrorResponse) => void): any;

  delete<T extends BaseEntity>(url: string, callback: () => void, errorCallback: (error: string) => void): any;

}
