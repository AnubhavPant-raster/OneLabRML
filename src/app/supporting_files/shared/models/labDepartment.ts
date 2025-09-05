import { BaseEntity } from "./base-entity";

export class LabDepartment extends BaseEntity {

    private _code!: string;
    private _name!: string;
    private _printOrder!: number;
    private _forceSeparateReport!: boolean;


    public get code(): string {
        return this._code;
    }
    public set code(value: string) {
        this._code = value;
    }

    public get name(): string {
        return this._name;
    }
    public set name(value: string) {
        this._name = value;
    }

    public get printOrder(): number {
        return this._printOrder;
    }
    public set printOrder(value: number) {
        this._printOrder = value;
    }
    public get forceSeparateReport(): boolean {
        return this._forceSeparateReport;
    }
    public set forceSeparateReport(value: boolean) {
        this._forceSeparateReport = value;
    }
    toJSON() {
        const department = {
            name: this.name,
            code: this.code,
            printOrder: this.printOrder,
            forceSeparateReport: this.forceSeparateReport
        };
        return Object.assign(department, this.getBaseEntity());
    }
}