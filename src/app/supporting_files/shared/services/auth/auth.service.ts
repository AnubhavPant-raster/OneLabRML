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
import { Router } from '@angular/router';
import { MenuDto } from '../../models/menu-dto';

@Injectable()
export class AuthService {

  public title!: string;
  public menuDtoList!: MenuDto[];


  constructor(public router: Router) { }

  /**
   * @description - Get token from local storage.
   */
  public getToken() {
    return localStorage.getItem('oauthToken');
  }

  /**
   * @description - Check whether the token is empty.
   */
  public isLoggedIn() {
    return this.getToken();
  }

  /**
 * @description - Get user id.
 */
  getUserId() {
    return localStorage.getItem('loggedInUser');
  }

  getRoleList() {
    return localStorage.getItem('state');
  }

  /**
   * @description - Method to logout.
  */
  public logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  /**
   * @description - Method to get breadcrumb using singleton service method.
   * @param { string } title.
   */
  public get getBreadCrumbTitle(): string {
    return this.title;
  }

  /**
   * @description - Method to set breadcrumb using singleton service method.
   * @param { string } title.
   */
  public set setBreadCrumbTitle(title: string) {
    this.title = title;
  }

  /**
   * @description - Method to get menudto list.
   * @param { MenuDto[] } getMenuDtoList.
  */
  public get getMenuDtoList(): MenuDto[] {
    return this.menuDtoList;
  }

  /**
   * @description - Method to set breadcrumb using singleton service method.
   * @param { MenuDto[] } setMenuDtoList.
  */
  public set setMenuDtoList(menuDtoList: MenuDto[]) {
    this.menuDtoList = menuDtoList;
  }



}
