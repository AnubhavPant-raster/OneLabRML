/*
 * ******************************************************************************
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
 *  ******************************************************************************
 */

/**
 * Address Helper domain model
 * This class represent address helper list
 */
import { Address } from './address';

export class AddressHelper {
  public id!: number;
  public fieldNameKeyName!: string;
  public fieldIdKeyName!: string;
  public requiredKeyName!: string;
  public fieldName: any;
  public fieldId!: string;
  public required!: boolean;
  public currentUrl!: string;
  public addressLineModel!: string;
  public initialOptionData!: Address;
  public mustSelected!: string;
  public isFormSubmitted: any;
  public items!:any;

  public setAddressLine(id: any) {
    this.addressLineModel = 'addressLine' + (id + 1);
    if (this.initialOptionData != null) {
      // this.mustSelected = this.initialOptionData[this.addressLineModel];
    }
  }
}
