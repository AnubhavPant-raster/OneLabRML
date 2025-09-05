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
import { DeviceType } from '../enums/device-type.enum';
import { BaseEntity } from './base-entity';


export class Device extends BaseEntity {

    private _name!: string;
    private _deviceType!: DeviceType;
    private _ipAddress!: string;
    private _port!: number;
    private _macAddress!: string;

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
     * Getter type
     *
     * @return
     */
    public get deviceType(): DeviceType {
        return this._deviceType;
    }

    /**
     * Setter type
     *
     * @param value
     */
    public set deviceType(value: DeviceType) {
        this._deviceType = value;
    }

    /**
     * Getter ipAddress
     *
     * @return
     */
    public get ipAddress(): string {
        return this._ipAddress;
    }

    /**
     * Setter ipAddress
     *
     * @param value
     */
    public set ipAddress(value: string) {
        this._ipAddress = value;
    }

    /**
     * Getter port
     *
     * @return
     */
    public get port(): number {
        return this._port;
    }

    /**
     * Setter port
     *
     * @param value
     */
    public set port(value: number) {
        this._port = value;
    }

    /**
     * Getter macAddress
     *
     * @return
     */
    public get macAddress(): string {
        return this._macAddress;
    }

    /**
     * Setter macAddress
     *
     * @param value
     */
    public set macAddress(value: string) {
        this._macAddress = value;
    }

    /** @description - Method to customizes JSON stringification behavior. */
    toJSON() {
        const device = {
            name: this.name,
            deviceType: this.deviceType,
            ipAddress: this.ipAddress,
            port: this.port,
            macAddress: this.macAddress
        };
        return Object.assign(device, this.getBaseEntity());
    }

}
