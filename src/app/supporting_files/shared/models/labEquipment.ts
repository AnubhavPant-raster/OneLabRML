import { BaseEntity } from "./base-entity";


export class LabEquipment extends BaseEntity {

    private _name!: string;
    private _serial!: number;
    private _manufacturerName!: string;
    private _purchaseDate!: Date;
    private _interfaceMode!: string;

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    public get serial(): number {
        return this._serial!;
    }

    public set serial(serial: number) {
        this._serial! = serial!;
    }

    public get manufacturerName(): string {
        return this._manufacturerName;
    }

    public set manufacturerName(manufacturerName: string) {
        this._manufacturerName = manufacturerName;
    }

    public get purchaseDate(): Date {
        return this._purchaseDate;
    }

    public set purchaseDate(purchaseDate: Date) {
        this._purchaseDate = purchaseDate;
    }

    public get interfaceMode(): string {
        return this._interfaceMode;
    }

    public set interfaceMode(interfaceMode: string) {
        this._interfaceMode = interfaceMode;
    }

    toJSON() {
        const equipment = {
            name: this.name,
            serial: this.serial,
            manufacturerName: this.manufacturerName,
            purchaseDate: this.purchaseDate,
            interfaceMode: this.interfaceMode
        };
        return Object.assign(equipment, this.getBaseEntity());
    }





}