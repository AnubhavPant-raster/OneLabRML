import { BaseEntity } from "./base-entity";
import { LabDepartment } from "./labDepartment";


export class BillSequence extends BaseEntity {

    private _name!: string;
    private _locationPrefix!: string;
    private _billTypePrefix!: string;
    private _width!: number;
    private _currentValue!: number;
    private _modifiedDate!: Date;
    private _modifiedBy!: string;
    private _locationId!: LabDepartment;
    private _billPrefix!: string;
    private _yearPrefix!: string;
    private _createdBy!: Date;
    private _locationBasedPrefix!: boolean;
    private _resetDate!: Date;
    private _resetYearValue!: string;


    public get resetYearValue(): string {
        return this._resetYearValue;
    }
    public set resetYearValue(value: string) {
        this._resetYearValue = value;
    }

    public get resetDate(): Date {
        return this._resetDate;
    }
    public set resetDate(value: Date) {
        this._resetDate = value;
    }

    public get locationBasedPrefix(): boolean {
        return this._locationBasedPrefix;
    }
    public set locationBasedPrefix(value: boolean) {
        this._locationBasedPrefix = value;
    }

    public get createdBy(): Date {
        return this._createdBy;
    }
    public set createdBy(value: Date) {
        this._createdBy = value;
    }

    public get yearPrefix(): string {
        return this._yearPrefix;
    }
    public set yearPrefix(value: string) {
        this._yearPrefix = value;
    }

    public get billPrefix(): string {
        return this._billPrefix;
    }
    public set billPrefix(value: string) {
        this._billPrefix = value;
    }

    public get locationId(): LabDepartment {
        return this._locationId;
    }
    public set locationId(value: LabDepartment) {
        this._locationId = value;
    }

    public get modifiedBy(): string {
        return this._modifiedBy;
    }
    public set modifiedBy(value: string) {
        this._modifiedBy = value;
    }

    public get modifiedDate(): Date {
        return this._modifiedDate;
    }
    public set modifiedDate(value: Date) {
        this._modifiedDate = value;
    }
    public get currentValue(): number {
        return this._currentValue;
    }
    public set currentValue(value: number) {
        this._currentValue = value;
    }

    public get width(): number {
        return this._width;
    }
    public set width(value: number) {
        this._width = value;
    }

    public get billTypePrefix(): string {
        return this._billTypePrefix;
    }
    public set billTypePrefix(value: string) {
        this._billTypePrefix = value;
    }

    public get locationPrefix(): string {
        return this._locationPrefix;
    }
    public set locationPrefix(value: string) {
        this._locationPrefix = value;
    }
    public get name(): string {
        return this._name;
    }
    public set name(value: string) {
        this._name = value;
    }

    toJSON() {
        const billSequence = {
            name: this.name,
            locationPrefix: this.locationPrefix,
            billTypePrefix: this.billTypePrefix,
            width: this.width,
            currentValue: this.currentValue,
            modifiedDate: this.modifiedDate,
            modifiedBy: this.modifiedBy,
            locationId: this.locationId,
            billPrefix: this.billPrefix,
            yearPrefix: this.yearPrefix,
            createdBy: this.createdBy,
            locationBasedPrefix: this.locationBasedPrefix,
            resetDate: this.resetDate,
            resetYearValue: this.resetYearValue
        }
        return Object.assign(billSequence, this.getBaseEntity());;
    }

}