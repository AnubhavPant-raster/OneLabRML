import { BaseEntity } from "./base-entity";

export class SampleItemDto extends BaseEntity {

    private _department!: string;
    private _unit!: string;
    private _methodology_equipment!: string;
    private _referenceRange!: string;
    private _result!: string;
    private _testName!: string;
    private _resultType!: number;
    private _comment!: string;
    private _options!: string[];
    private _sampleNumber!: string;
    private _labTestId!: number;
    private _patientReferenceNumber!: string;
    private _methodologyId!: number;
    private _equipmentId!: number;
    private _testMethodologyId!: number;


    public get patientReferenceNumber(): string {
        return this._patientReferenceNumber;
    }
    public set patientReferenceNumber(value: string) {
        this._patientReferenceNumber = value;
    }

    public get methodologyId(): number {
        return this._methodologyId;
    }
    public set methodologyId(value: number) {
        this._methodologyId = value;
    }

    public get equipmentId(): number {
        return this._equipmentId;
    }
    public set equipmentId(value: number) {
        this._equipmentId = value;
    }
    public get testMethodologyId(): number {
        return this._testMethodologyId;
    }
    public set testMethodologyId(value: number) {
        this._testMethodologyId = value;
    }
    public get labTestId(): number {
        return this._labTestId;
    }
    public set labTestId(value: number) {
        this._labTestId = value;
    }

    public get sampleNumber(): string {
        return this._sampleNumber;
    }
    public set sampleNumber(value: string) {
        this._sampleNumber = value;
    }

    public get options(): string[] {
        return this._options;
    }
    public set options(value: string[]) {
        this._options = value;
    }


    public get department(): string {
        return this._department;
    }
    public set department(value: string) {
        this._department = value;
    }

    public get unit(): string {
        return this._unit;
    }
    public set unit(value: string) {
        this._unit = value;
    }

    public get methodology_equipment(): string {
        return this._methodology_equipment;
    }
    public set methodology_equipment(value: string) {
        this._methodology_equipment = value;
    }

    public get referenceRange(): string {
        return this._referenceRange;
    }
    public set referenceRange(value: string) {
        this._referenceRange = value;
    }

    public get result(): string {
        return this._result;
    }
    public set result(value: string) {
        this._result = value;
    }

    public get testName(): string {
        return this._testName;
    }
    public set testName(value: string) {
        this._testName = value;
    }

    public get resultType(): number {
        return this._resultType;
    }
    public set resultType(value: number) {
        this._resultType = value;
    }
    private _status!: number;
    public get status(): number {
        return this._status;
    }
    public set status(value: number) {
        this._status = value;
    }

    public get comment(): string {
        return this._comment;
    }
    public set comment(value: string) {
        this._comment = value;
    }


    toJSON() {
        const sampleItemDto = {
            department: this.department,
            unit: this.unit,
            methodology_equipment: this.methodology_equipment,
            referencerange: this.referenceRange,
            result: this.result,
            testName: this.testName,
            resultType: this.resultType,
            status: this.status,
            comment: this.comment,
            options: this.options,
            sampleNumber: this.sampleNumber,
            labTestId: this.labTestId,
            patientReferenceNumber: this.patientReferenceNumber,
            methodologyId: this.methodologyId,
            equipmentId: this.equipmentId,
            testMethodologyId: this.testMethodologyId
        };
        return Object.assign(sampleItemDto, this.getBaseEntity());
    }

}