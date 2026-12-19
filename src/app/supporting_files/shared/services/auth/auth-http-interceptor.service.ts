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
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { AuthService } from "./auth.service";
import { Router } from "@angular/router";
import { MatSnackBar } from "@angular/material/snack-bar";
import { catchError } from "rxjs/operators";
import { MatDialog } from "@angular/material/dialog";
import { TranslateService } from "@ngx-translate/core";
import { showErrorMessage } from "../../util/raster-utils";
import { baseUrl, lisBaseUrl } from "../../util/constants";

@Injectable({
  providedIn: "root",
})
export class AuthHttpInterceptorService implements HttpInterceptor {
  // Api to skip headers.
  private apiWithoutHeaders: string[] = [
    `${lisBaseUrl}token`,
    `${lisBaseUrl}current-user`,
    `${lisBaseUrl}auth`,
    `${lisBaseUrl}users-by-name`,
    `${lisBaseUrl}users-update-password`,
    `${lisBaseUrl}send-otp`,
    `${lisBaseUrl}getOtpByUhid`,
    `${lisBaseUrl}validateOtp`,
    `${lisBaseUrl}verify-otp`,
    `${lisBaseUrl}islicenseAvailable`,
    `${lisBaseUrl}getDepartmentWiseDashboardArray`,
    `${lisBaseUrl}download`,
    `${lisBaseUrl}upload`,
    "assets/api/url-config.json",
    "assets/api/permission-url.json",
    "./assets/i18n/en.json",
    "./assets/i18n/tamil.json",
  ];

  constructor(
    private authService: AuthService,
    private router: Router,
    private matSnackBar: MatSnackBar,
    private matDialog: MatDialog,
    private translateService: TranslateService,
  ) {}

  // intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
  //   if (this.apiWithoutHeaders.includes(req.url)) {
  //     return this.handleApiRequest(req, next);
  //   } else if (this.apiWithoutHeaders.includes(req.url) && !this.authService.getToken() || !this.authService.getUserId() || !this.authService.getRoleList()) {
  //     let exceptionMessage: string;
  //     if (!this.authService.getToken()) {
  //       exceptionMessage = 'tokenNotFound';
  //       console.log('Token not Found..')
  //     } else {
  //       exceptionMessage = 'userIdNotFound';
  //     }
  //     this.matDialog.closeAll();
  //     localStorage.clear();
  //     this.router.navigate(['login']);
  //     return throwError(this.translateService.instant(exceptionMessage));
  //   } else {
  //     return this.handleApiRequest(req, next);
  //   }
  // }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    // Case 1: APIs that don’t need headers (like login, otp, translations etc.)
    // if (this.apiWithoutHeaders.includes(req.url)) {
    //   return this.handleApiRequest(req, next);
    // }

    if (this.apiWithoutHeaders.some((u) => req.url.includes(u))) {
      return this.handleApiRequest(req, next);
    }

    // Case 2: Protected APIs – must have token, userId and role
    if (
      !this.authService.getToken() ||
      !this.authService.getUserId() ||
      !this.authService.getRoleList()
    ) {
      let exceptionMessage: string;
      if (!this.authService.getToken()) {
        exceptionMessage = "tokenNotFound";
        console.log("Token not Found..");
      } else {
        exceptionMessage = "userIdNotFound";
      }
      this.matDialog.closeAll();
      localStorage.clear();
      this.router.navigate(["login"]);
      return throwError(this.translateService.instant(exceptionMessage));
    }

    // Case 3: Normal request – add headers and continue
    return this.handleApiRequest(req, next);
  }

  /**
   * @description - Handle api request.
   * @param req - Http request.
   * @param next - Http handler.
   * @returns - Http event.
   */
  private handleApiRequest(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();

    let authReq = req;

    if (token) {
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        showErrorMessage(this.matSnackBar, error);

        if (error.status === 401 || error.message === "Unauthorized") {
          this.matDialog.closeAll();
          localStorage.clear();
          this.router.navigate(["login"]);
        }

        return throwError(() => error);
      }),
    );
  }
}
