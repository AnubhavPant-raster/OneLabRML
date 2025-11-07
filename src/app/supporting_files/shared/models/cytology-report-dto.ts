import { BaseEntity } from "./base-entity";



export class CytologyReportDto extends BaseEntity {

    private _cytologyReportId!: number;
    private _sampleItemId!: number;

    // private _specimen!: string;
    // private _gramStain!: string;
    // private _title!: string;
    // private _culture!: string;
    // private _status!: number;
    private _testName!:string;
    private _comment!: string;
    private _clinicalDetail!: string;
    private _methodology!: string;


    public get cytologyReportId(): number {
        return this._cytologyReportId;
    }
    public set cytologyReportId(value: number) {
        this._cytologyReportId = value;
    }

    public get testName():string{
        return this._testName;
    }

    public set testName(value:string){
        this._testName=value;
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

    public get clinicalDetail(): string{
        return this._clinicalDetail;
    }

    public set clinicalDetail(value:string){
        this._clinicalDetail = value;
    }

    public get methodology(): string{
        return this._methodology;
    }

    public set methodology(value:string){
        this._methodology = value;
    }

  
    // public get title(): string {
    //     return this._title;
    // }

    // public set title(value: string) {
    //     this._title = value;
    // }


    toJSON() {
        const cytologyReport = {
            cytologyReportId: this.cytologyReportId,
            sampleItemId: this.sampleItemId,
            testName:this.testName,
            clinicalDetail:this.clinicalDetail,
            comment: this.comment,
        };
        return Object.assign(cytologyReport, this.getBaseEntity());
    }


}