import { LabMicroBiologyDrug } from "./lab-microbiology-drug";


export class OrganismDto {
    private _microbiologyReportId!: number;
    private _organism!: string;
    private _colonyCount!: string;
    private _antibiotics!: AntibioticDto[];
    private _deleted: boolean = false;


    public get microbiologyReportId(): number {
        return this._microbiologyReportId;
    }
    public set microbiologyReportId(value: number) {
        this._microbiologyReportId = value;
    }
    public get organism(): string {
        return this._organism;
    }
    public set organism(value: string) {
        this._organism = value;
    }

    public get colonyCount(): string {
        return this._colonyCount;
    }
    public set colonyCount(value: string) {
        this._colonyCount = value;
    }

    public get antibiotics(): AntibioticDto[] {
        return this._antibiotics;
    }
    public set antibiotics(value: AntibioticDto[]) {
        this._antibiotics = value;
    }

    public get deleted(): boolean {
        return this._deleted;
    }
    public set deleted(value: boolean) {
        this._deleted = value;
    }

    toJSON() {
        const organismDto = {
            microbiologyReportId: this.microbiologyReportId,
            organism: this.organism,
            colonyCount: this.colonyCount,
            antibiotics: this.antibiotics,
            deleted: this.deleted
        };
        return Object.assign(organismDto);
    }
}

export class AntibioticDto {
    private _microbiologyReportItemId!: number;
    private _drugId!: LabMicroBiologyDrug;
    private _drugName!: string;
    private _isolate!: string;
    private _result!: string;

    public get microbiologyReportItemId(): number {
        return this._microbiologyReportItemId;
    }
    public set microbiologyReportItemId(value: number) {
        this._microbiologyReportItemId = value;
    }

    public get drugId(): LabMicroBiologyDrug {
        return this._drugId;
    }
    public set drugId(value: LabMicroBiologyDrug) {
        this._drugId = value;
    }

    public get drugName(): string {
        return this._drugName;
    }
    public set drugName(value: string) {
        this._drugName = value;
    }

    public get isolate(): string {
        return this._isolate;
    }
    public set isolate(value: string) {
        this._isolate = value;
    }

    public get result(): string {
        return this._result;
    }
    public set result(value: string) {
        this._result = value;
    }


    toJSON() {
        const antibioticDto = {
            microbiologyReportItemId: this.microbiologyReportItemId,
            drugId: this.drugId,
            drugName: this.drugName,
            isolate: this.isolate,
            result: this.result
        };
        return Object.assign(antibioticDto);
    }

}