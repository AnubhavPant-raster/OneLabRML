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
import { Subject } from 'rxjs';

@Injectable()
export class GettersService {

    public componentName = new Subject();
    public moduleName = new Subject();
    constructor() { }

    public obj: any;

    public get getObject() {
        return this.obj;
    }

    public set setObject(selectedObj: any) {
        this.obj = selectedObj;
    }

}
