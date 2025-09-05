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
import {
  Directive, HostBinding, Inject, Input, OnInit, OnDestroy
} from '@angular/core';

import { AppDropdownDirective } from './dropdown.directive';

@Directive({
  selector: '[appDropdownLink]'
})

export class DropdownLinkDirective implements OnInit, OnDestroy {

  @Input() public group: any;

  protected isOpenMenuItems!: boolean;
  protected navMenuItem: AppDropdownDirective;

  public constructor(@Inject(AppDropdownDirective) navMenuItem: AppDropdownDirective) {
    this.navMenuItem = navMenuItem;
  }

  public ngOnInit() {
    this.navMenuItem.addLink(this);
  }

  public toggle() {
    this.open = !this.open;
  }

  @HostBinding('class.open')
  get open(): boolean {
    return this.isOpenMenuItems;
  }

  set open(isToggle: boolean) {
    this.isOpenMenuItems = isToggle;
    if (isToggle) {
      this.navMenuItem.closeOtherLinks(this);
    }
  }

  public ngOnDestroy() {
    this.navMenuItem.removeGroup(this);
  }

}
