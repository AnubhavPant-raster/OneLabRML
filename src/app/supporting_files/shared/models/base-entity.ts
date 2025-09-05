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

export class User {
  public username!: string;
  public password!: string;
  public branchId!: string;
  public organizationId!: string;
}

export abstract class BaseEntity {

  private _id!: number;
  private _active!: boolean;
  private _createdTime!: Date;
  private _createdUser!: any;
  private _modifiedTime!: Date;
  private _modifiedUser!: any;
  private _branchId!: string;
  private _organizationId!: string;


  /**
   * Getter id
   * @return {number}
   */
  public get id(): number {
    return this._id;
  }

  /**
   * Setter id
   * @param {number} value
   */
  public set id(value: number) {
    this._id = value;
  }

  /**
   * Getter active
   * @return {boolean}
   */
  public get active(): boolean {
    return this._active;
  }

  /**
   * Setter active
   * @param {boolean} value
   */
  public set active(value: boolean) {
    this._active = value;
  }

  /**
   * Getter createdDate
   * @return {Date}
   */
  public get createdTime(): Date {
    return this._createdTime;
  }

  /**
   * Setter createdDate
   * @param {Date} value
   */
  public set createdTime(value: Date) {
    this._createdTime = value;
  }

  /**
   * Getter createdBy
   * @return {string}
   */
  public get createdUser(): any {
    return this._createdUser;
  }

  /**
   * Setter createdBy
   * @param {string} value
   */
  public set createdUser(value: any) {
    this._createdUser = value;
  }

  /**
   * Getter modifiedDate
   * @return {Date}
   */
  public get modifiedTime(): Date {
    return this._modifiedTime;
  }

  /**
   * Setter modifiedDate
   * @param {Date} value
   */
  public set modifiedTime(value: Date) {
    this._modifiedTime = value;
  }

  /**
   * Getter modifiedBy
   * @return {string}
   */
  public get modifiedUser(): any {
    return this._modifiedUser;
  }

  /**
   * Setter modifiedBy
   * @param {string} value
   */
  public set modifiedUser(value: any) {
    this._modifiedUser = value;
  }

  /**
   * Getter branchId
   * @return {string}
   */
  public get branchId(): string {
    return this._branchId;
  }

  /**
   * Setter branchId
   * @param {string} value
   */
  public set branchId(value: string) {
    this._branchId = value;
  }

  /**
   * Getter organizationId
   * @return {string}
   */
  public get organizationId(): string {
    return this._organizationId;
  }

  /**
   * Setter organizationId
   * @param {string} value
   */
  public set organizationId(value: string) {
    this._organizationId = value;
  }

  /**
   * @description - Method to get Base entiy properties
   */
  public getBaseEntity(): Object {
    return {
      id: this.id,
      active: this.active,
      createdUser: this.createdUser,
      createdTime: this.createdTime,
      modifiedUser: this.modifiedUser,
      modifiedTime: this.modifiedTime,
      branchId: this.branchId,
      organizationId: this.organizationId
    };
  }
}
