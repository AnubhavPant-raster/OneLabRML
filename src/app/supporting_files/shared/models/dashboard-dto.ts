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

export class DashboardDto {

  private _receiveSample!: number;
  private _resultUpdate!: number;
  private _validateResult!: number;
  private _approveResult!: number;
  private _reportConfirmation!: number;
  private _pendingSample!: number;
  private _outsourceReceiveSample!: number;
  private _outsourceResultUpdate!: number;



  public get receiveSample(): number {
    return this._receiveSample;
  }
  public set receiveSample(value: number) {
    this._receiveSample = value;
  }



  public get resultUpdate(): number {
    return this._resultUpdate;
  }
  public set resultUpdate(value: number) {
    this._resultUpdate = value;
  }



  public get validateResult(): number {
    return this._validateResult;
  }
  public set validateResult(value: number) {
    this._validateResult = value;
  }



  public get approveResult(): number {
    return this._approveResult;
  }
  public set approveResult(value: number) {
    this._approveResult = value;
  }



  public get reportConfirmation(): number {
    return this._reportConfirmation;
  }
  public set reportConfirmation(value: number) {
    this._reportConfirmation = value;
  }



  public get pendingSample(): number {
    return this._pendingSample;
  }
  public set pendingSample(value: number) {
    this._pendingSample = value;
  }



  public get outsourceReceiveSample(): number {
    return this._outsourceReceiveSample;
  }
  public set outsourceReceiveSample(value: number) {
    this._outsourceReceiveSample = value;
  }



  public get outsourceResultUpdate(): number {
    return this._outsourceResultUpdate;
  }
  public set outsourceResultUpdate(value: number) {
    this._outsourceResultUpdate = value;
  }







  /** @description - Method to customizes JSON string behavior. */
  toJSON() {
    return {
      receiveSample: this.receiveSample,
      resultUpdate: this.resultUpdate,
      validateResult: this.validateResult,
      approveResult: this.approveResult,
      reportConfirmation: this.reportConfirmation,
      pendingSample: this.pendingSample,
      outsourceReceiveSample: this.outsourceReceiveSample,
      outsourceResultUpdate: this.outsourceResultUpdate,

    };

  }
}