import { BaseEntity } from "./base-entity";

export class LabPathologyReport extends BaseEntity {
    private _sampleItem!: number;
    private _observationResult!: string;


    public get sampleItem(): number {
        return this._sampleItem;
    }
    public set sampleItem(value: number) {
        this._sampleItem = value;
    }

    public get observationResult(): string {
        return this._observationResult;
    }
    public set observationResult(value: string) {
        this._observationResult = value;
    }


    public toJSON() {
        const labHistopathologyReport = {
            sampleItem: this.sampleItem,
            observationResult: this.observationResult
        };
        return Object.assign(labHistopathologyReport, this.getBaseEntity());
    }



}