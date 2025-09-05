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
import {
  CanActivateChild, ActivatedRouteSnapshot, RouterStateSnapshot, Router, CanDeactivate, CanActivate,
  CanLoad, Route
} from '@angular/router';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { TitleCasePipe } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { isPresent } from '../../util/raster-utils';

export interface CanComponentDeactivate {
  canDeactivate: () => Observable<boolean> | Promise<boolean> | boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivateChild, CanActivate, CanLoad, CanDeactivate<CanComponentDeactivate> {

  private byPassRouteUrl = ['login/location', 'login/branches', 'login/applications', 'login/forgot-password', 'sessions/404',
    'login/pharmacy-data-migration'];

  constructor(private router: Router, private authService: AuthService,
    private titleService: Title, private translate: TranslateService) {
  }

  /**
   * @description - Allow user to lazy load module
   * @param route
   */
  canLoad(route: Route): boolean {
    if (!isPresent(this.authService.isLoggedIn())) {
      this.router.navigate(['/login']);
      return false;
    }
    return true;
  }

  /**
   * @description - Can activate child component.
   */
  public canActivateChild(): boolean {
    if (!isPresent(this.authService.isLoggedIn())) {
      this.router.navigate(['/login']);
      return false;
    } else {
      return true;
    }
  }

  /**
   * @description - Can activate component.
   * @param next
   * @param state
   */
  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (!isPresent(this.authService.isLoggedIn())) {
      this.router.navigate(['/login']);
      return false;
    } else {
      return true;
    }
  }

  /**
   * @description - Method to deactivate the specified component.
   * @param component
   * @param route
   * @param state
   */
  public canDeactivate(component: CanComponentDeactivate, route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return component.canDeactivate ? component.canDeactivate() : true;
  }
}
