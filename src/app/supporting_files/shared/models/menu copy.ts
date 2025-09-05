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

import { BaseEntity } from './base-entity';

export class Menu extends BaseEntity {

  private _name!: string;
  private _displayName!: string;
  private _order!: number;
  private _icon!: string;
  private _url!: string;
  private _parentMenu!: string;
  private _members!: string[];
  private _applicationName!: string;
  private _selected!: boolean;

  constructor() {
    super();
    this.selected = false;
  }

  /**
   * Getter displayName
   *
   * @return
   */
  public get displayName(): string {
    return this._displayName;
  }

  /**
   * Setter displayName
   *
   * @param value
   */
  public set displayName(value: string) {
    this._displayName = value;
  }

  /**
   * Getter name
   *
   * @return
   */
  public get name(): string {
    return this._name;
  }

  /**
   * Setter name
   *
   * @param value
   */
  public set name(value: string) {
    this._name = value;
  }

  /**
   * Getter order
   *
   * @return
   */
  public get order(): number {
    return this._order;
  }

  /**
   * Setter order
   *
   * @param value
   */
  public set order(value: number) {
    this._order = value;
  }

  /**
   * Getter icon
   *
   * @return
   */
  public get icon(): string {
    return this._icon;
  }

  /**
   * Setter icon
   *
   * @param value
   */
  public set icon(value: string) {
    this._icon = value;
  }

  /**
   * Getter url
   *
   * @return
   */
  public get url(): string {
    return this._url;
  }

  /**
   * Setter url
   *
   * @param value
   */
  public set url(value: string) {
    this._url = value;
  }

  /**
   * Getter _parentMenu
   *
   * @return
   */
  public get parentMenu(): string {
    return this._parentMenu;
  }

  /**
   * Setter _parentMenu
   *
   * @param value
   */
  public set parentMenu(value: string) {
    this._parentMenu = value;
  }

  /**
   * Getter members
   *
   * @return
   */
  public get members(): string[] {
    return this._members;
  }

  /**
   * Setter members
   *
   * @param value
   */
  public set members(value: string[]) {
    this._members = value;
  }

  /**
   * Getter applicationName
   *
   * @return
   */
  public get applicationName(): string {
    return this._applicationName;
  }

  /**
   * Setter applicationName
   *
   * @param value
   */
  public set applicationName(value: string) {
    this._applicationName = value;
  }

  /**
   * Getter selected
   *
   * @return
   */
  public get selected(): boolean {
    return this._selected;
  }

  /**
   * Setter selected
   *
   * @param value
   */
  public set selected(value: boolean) {
    this._selected = value;
  }

  /**
   * @description - Method to get Base entiy properties
   */
  toJSON() {
    const menu = {
      name: this.name,
      displayName: this.displayName,
      order: this.order,
      icon: this.icon,
      url: this.url,
      parentMenu: this.parentMenu,
      members: this.members,
      applicationName: this.applicationName
    };
    return Object.assign(menu, this.getBaseEntity());
  }
}
