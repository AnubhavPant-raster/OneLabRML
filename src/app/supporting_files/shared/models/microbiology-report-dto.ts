import { BaseEntity } from "./base-entity";
import { OrganismDto } from "./organism-dto";


export class MicrobiologyReportDto extends BaseEntity {

    private _micribiologyReportId!: number;
    private _sampleItemId!: number;
    private _specimen!: string;
    private _gramStain!: string;
    private _title!: string;
    private _culture!: string;
    private _status!: number;
    private _comment!: string;
    private _organisms!: OrganismDto;


    public get micribiologyReportId(): number {
        return this._micribiologyReportId;
    }
    public set micribiologyReportId(value: number) {
        this._micribiologyReportId = value;
    }

    public get sampleItemId(): number {
        return this._sampleItemId;
    }
    public set sampleItemId(value: number) {
        this._sampleItemId = value;
    }
    public get comment(): string {
        return this._comment;
    }
    public set comment(value: string) {
        this._comment = value;
    }

    public get organisms(): OrganismDto {
        return this._organisms;
    }
    public set organisms(value: OrganismDto) {
        this._organisms = value;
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

    public get status(): number {
        return this._status;
    }

    public set status(value: number) {
        this._status = value;
    }


    toJSON() {
        const microbiologyReport = {
            micribiologyReportId: this.micribiologyReportId,
            sampleItemId: this.sampleItemId,
            specimen: this.specimen,
            gramStain: this.gramStain,
            title: this.title,
            culture: this.culture,
            status: this.status,
            comment: this.comment,
            organisms: this.organisms
        };
        return Object.assign(microbiologyReport, this.getBaseEntity());
    }


}
