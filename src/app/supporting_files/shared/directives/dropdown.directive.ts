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
import { Directive, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { DropdownLinkDirective } from './dropdown-link.directive';
import { filter } from 'rxjs/operators';

@Directive({
  selector: '[appDropdown]'
})

export class AppDropdownDirective implements OnInit {

  protected navMenuDropdownLinkDirective: Array<DropdownLinkDirective> = [];

  constructor(private router: Router) { }

  public ngOnInit() {
    this.initNavMenuItems();
  }

  /**
  *  @description - Initialize menu items
  */
  private initNavMenuItems() {
    const filterObserver = this.router.events.pipe(filter(event => (event instanceof NavigationEnd)));
    filterObserver.subscribe(() => {
      this.navMenuDropdownLinkDirective.forEach((dropdownLinkDirective: DropdownLinkDirective) => {
        if (dropdownLinkDirective.group != null) {
          this.openCloseMenuLinks(dropdownLinkDirective);
        }
      });
    });
  }

  /**
  *  @description - toggle menu links
  */
  private openCloseMenuLinks(dropdownLinkDirective: DropdownLinkDirective) {
    const routeUrl = this.getUrl();
    const currentUrl = routeUrl.split('/');
    if (currentUrl.indexOf(dropdownLinkDirective.group) > 0) {
      dropdownLinkDirective.open = true;
      this.closeOtherLinks(dropdownLinkDirective);
    }
  }

  /**
  *  @description - Close menu links
  */
  public closeOtherLinks(openDropdownLinkDirective: DropdownLinkDirective) {
    this.navMenuDropdownLinkDirective.forEach((link: DropdownLinkDirective) => {
      if (link !== openDropdownLinkDirective) {
        link.open = false;
      }
    });
  }

  /**
   * @description - Add menu links
   * @param link
   */
  public addLink(link: DropdownLinkDirective) {
    this.navMenuDropdownLinkDirective.push(link);
  }

  /**
   * @description - Remove menu links
   * @param link
   */
  public removeGroup(link: DropdownLinkDirective) {
    const index = this.navMenuDropdownLinkDirective.indexOf(link);
    if (index !== -1) {
      this.navMenuDropdownLinkDirective.splice(index, 1);
    }
  }

  /**
   * @description - Invoke to get menu url
   */
  public getUrl() {
    return this.router.url;
  }

}
