import { BaseEntity } from "./base-entity";
import { LabMicroBiologyDrug } from "./lab-microbiology-drug";
import { MicrobiologyReport } from "./microbiology-report";


export class MicrobiologyReportItem extends BaseEntity {

    private _microbiologyReport!: MicrobiologyReport;
    private _drug!: LabMicroBiologyDrug;
    private _drugName!: string;
    private _isolate1!: string;
    private _result1!: string;
    private _resultOneUnit!: string;
    private _isolate2!: string;
    private _result2!: string;
    private _resultTwoUnit!: string;


    public get microbiologyReport(): MicrobiologyReport {
        return this._microbiologyReport;
    }

    public set microbiologyReport(value: MicrobiologyReport) {
        this._microbiologyReport = value;
    }

    public get drug(): LabMicroBiologyDrug {
        return this._drug;
    }

    public set drug(value: LabMicroBiologyDrug) {
        this._drug = value;
    }

    public get drugName(): string {
        return this._drugName;
    }

    public set drugName(value: string) {
        this._drugName = value;
    }

    public get isolate1(): string {
        return this._isolate1;
    }

    public set isolate1(value: string) {
        this._isolate1 = value;
    }

    public get result1(): string {
        return this._result1;
    }

    public set result1(value: string) {
        this._result1 = value;
    }

    public get resultOneUnit(): string {
        return this._resultOneUnit;
    }

    public set resultOneUnit(value: string) {
        this._resultOneUnit = value;
    }

    public get isolate2(): string {
        return this._isolate2;
    }

    public set isolate2(value: string) {
        this._isolate2 = value;
    }

    public get result2(): string {
        return this._result2;
    }

    public set result2(value: string) {
        this._result2 = value;
    }

    public get resultTwoUnit(): string {
        return this._resultTwoUnit;
    }

    public set resultTwoUnit(value: string) {
        this._resultTwoUnit = value;
    }

    toJSON() {
        const microbiologyReportItem = {
            microbiologyReport: this.microbiologyReport,
            drug: this.drug,
            drugName: this.drugName,
            isolate1: this.isolate1,
            result1: this.result1,
            resultOneUnit: this.resultOneUnit,
            isolate2: this.isolate2,
            result2: this.result2,
            resultTwoUnit: this.resultTwoUnit,
        };
        return Object.assign(microbiologyReportItem, this.getBaseEntity());
    }


}