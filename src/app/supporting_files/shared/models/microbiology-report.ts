import { BaseEntity } from "./base-entity";
import { LabPatientSampleItem } from "./labPatientSampleItem";

export class MicrobiologyReport extends BaseEntity {


    private _sampleItem!: number;
    private _specimen!: string;
    private _gramStain!: string;
    private _title!: string;
    private _culture!: string;
    private _isolate1!: string;
    private _colonyCount1!: string;
    private _isolate2!: string;
    private _colonyCount2!: string;
    private _status!: number;


    public get sampleItem(): number {
        return this._sampleItem;
    }

    public set sampleItem(value: number) {
        this._sampleItem = value;
    }

    public get specimen(): string {
        return this._specimen;
    }

    public set specimen(value: string) {
        this._specimen = value;
    }

    public get gramStain(): string {
        return this._gramStain;
    }

    public set gramStain(value: string) {
        this._gramStain = value;
    }

    public get title(): string {
        return this._title;
    }

    public set title(value: string) {
        this._title = value;
    }

    public get culture(): string {
        return this._culture;
    }

    public set culture(value: string) {
        this._culture = value;
    }

    public get isolate1(): string {
        return this._isolate1;
    }

    public set isolate1(value: string) {
        this._isolate1 = value;
    }

    public get colonyCount1(): string {
        return this._colonyCount1;
    }

    public set colonyCount1(value: string) {
        this._colonyCount1 = value;
    }

    public get isolate2(): string {
        return this._isolate2;
    }

    public set isolate2(value: string) {
        this._isolate2 = value;
    }

    public get colonyCount2(): string {
        return this._colonyCount2;
    }

    public set colonyCount2(value: string) {
        this._colonyCount2 = value;
    }

    public get status(): number {
        return this._status;
    }

    public set status(value: number) {
        this._status = value;
    }


    toJSON() {
        const microbiologyReport = {
            sampleItem: this.sampleItem,
            specimen: this.specimen,
            gramStain: this.gramStain,
            title: this.title,
            culture: this.culture,
            isolate1: this.isolate1,
            colonyCount1: this.colonyCount1,
            isolate2: this.isolate2,
            colonyCount2: this.colonyCount2,
            status: this.status
        };
        return Object.assign(microbiologyReport, this.getBaseEntity());
    }

}