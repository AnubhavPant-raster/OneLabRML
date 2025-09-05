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

export class Address extends BaseEntity {

    private _addressLine1!: string;
    private _addressLine2!: string;
    private _addressLine3!: string;
    private _addressLine4!: string;
    private _addressLine5!: string;
    private _addressLine6!: string;
    private _addressLine7!: string;
    private _addressLine8!: string;
    private _addressLine9!: string;
    private _addressLine10!: string;
    private _addressLineLabelMapId!: number;
    private _countryId!: number;


    /**
     * Getter addressLine1
     * @return {string}
     */
    public get addressLine1(): string {
        return this._addressLine1;
    }

    /**
     * Setter addressLine1
     * @param {string} value
     */
    public set addressLine1(value: string) {
        this._addressLine1 = value;
    }

    /**
     * Getter addressLine2
     * @return {string}
     */
    public get addressLine2(): string {
        return this._addressLine2;
    }

    /**
     * Setter addressLine2
     * @param {string} value
     */
    public set addressLine2(value: string) {
        this._addressLine2 = value;
    }

    /**
     * Getter addressLine3
     * @return {string}
     */
    public get addressLine3(): string {
        return this._addressLine3;
    }

    /**
     * Setter addressLine3
     * @param {string} value
     */
    public set addressLine3(value: string) {
        this._addressLine3 = value;
    }

    /**
     * Getter addressLine4
     * @return {string}
     */
    public get addressLine4(): string {
        return this._addressLine4;
    }

    /**
     * Setter addressLine4
     * @param {string} value
     */
    public set addressLine4(value: string) {
        this._addressLine4 = value;
    }

    /**
     * Getter addressLine5
     * @return {string}
     */
    public get addressLine5(): string {
        return this._addressLine5;
    }

    /**
     * Setter addressLine5
     * @param {string} value
     */
    public set addressLine5(value: string) {
        this._addressLine5 = value;
    }

    /**
     * Getter addressLine6
     * @return {string}
     */
    public get addressLine6(): string {
        return this._addressLine6;
    }

    /**
     * Setter addressLine6
     * @param {string} value
     */
    public set addressLine6(value: string) {
        this._addressLine6 = value;
    }

    /**
     * Getter addressLine7
     * @return {string}
     */
    public get addressLine7(): string {
        return this._addressLine7;
    }

    /**
     * Setter addressLine7
     * @param {string} value
     */
    public set addressLine7(value: string) {
        this._addressLine7 = value;
    }

    /**
     * Getter addressLine8
     * @return {string}
     */
    public get addressLine8(): string {
        return this._addressLine8;
    }

    /**
     * Setter addressLine8
     * @param {string} value
     */
    public set addressLine8(value: string) {
        this._addressLine8 = value;
    }

    /**
     * Getter addressLine9
     * @return {string}
     */
    public get addressLine9(): string {
        return this._addressLine9;
    }

    /**
     * Setter addressLine9
     * @param {string} value
     */
    public set addressLine9(value: string) {
        this._addressLine9 = value;
    }

    /**
     * Getter addressLine10
     * @return {string}
     */
    public get addressLine10(): string {
        return this._addressLine10;
    }

    /**
     * Setter addressLine10
     * @param {string} value
     */
    public set addressLine10(value: string) {
        this._addressLine10 = value;
    }

    /**
     * Getter addressLineLabelMapId
     * @return {number}
     */
    public get addressLineLabelMapId(): number {
        return this._addressLineLabelMapId;
    }

    /**
     * Setter addressLineLabelMapId
     * @param {number} value
     */
    public set addressLineLabelMapId(value: number) {
        this._addressLineLabelMapId = value;
    }

    /**
     * Getter countryId
     * @return {number}
     */
    public get countryId(): number {
        return this._countryId;
    }

    /**
     * Setter countryId
     * @param {number} value
     */
    public set countryId(value: number) {
        this._countryId = value;
    }

    /** @description - Method to customizes JSON stringification behavior. */
    toJSON() {
        const address = {
            addressLine1: this.addressLine1,
            addressLine2: this.addressLine2,
            addressLine3: this.addressLine3,
            addressLine4: this.addressLine4,
            addressLine5: this.addressLine5,
            addressLine6: this.addressLine6,
            addressLine7: this.addressLine7,
            addressLine8: this.addressLine8,
            addressLine9: this.addressLine9,
            addressLine10: this.addressLine10,
            addressLineLabelMapId: this.addressLineLabelMapId,
            countryId: this.countryId
        };
        return Object.assign(address, this.getBaseEntity());
    }
}
