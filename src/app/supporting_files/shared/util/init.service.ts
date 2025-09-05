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
import { Server } from './server';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
// import { environment } from '../../../../environments/environment';

@Injectable()
export class InitService {

  private urlConfiguration!: Server;
  private urlConfigPath = 'assets/api/url-config.json';

  constructor(private http: HttpClient) {
  }

  /**
   * Constructs base URL.
   *
   * @returns Base URL.
   */
  public getBaseUrl() {
    return `${environment.baseUrl}`;
  }

  /**
   * @description - Configuration file to be invoked
   */
  public getConfig() {
    return this.urlConfiguration;
  }

  /**
   * @description - Load url configuration file
   */
  public load() {
    this.http.get(this.urlConfigPath).subscribe((jsonItems: any) => {
      this.urlConfiguration = jsonItems['urlConfig'][0];
    });
  }

}
