import { BaseEntity } from "./base-entity";



export class WorkOrder extends BaseEntity {

    private _machineName!: string;
    private _machineTestCode!: string;
    private _type!: number;
    private _queryTime!: Date;
    private _resultTime!: Date;
    private _referenceNumber!: string;
    private _sampleNumber!: string;
    private _hisNumber!: string;
    private _ipNumber!: string;
    private _patientInfo!: string;
    private _testName!: string;
    private _lisTestCode!: string;
    private _sampleType!: string;
    private _result!: string;
    private _formattedResult!: string;
    private _unit!: string;
    private _remarks!: string;
    private _referenceRange!: string;
    private _resultIndicator!: number;
    private _status!: number;
    private _flag!: number;
    private _labOrderItem!: number;
    private _hisReceiptNumber!: string;
    private _hisReceiptDate!: Date;
    private _hisTestAmount!: number;
    private _uploadedTime!: Date;
    private _hisPackageName!: string;
    private _lablinkMachineId!: number;
    private _base64Data!: string;


    public get machineName(): string {
        return this._machineName;
    }
    public set machineName(value: string) {
        this._machineName = value;
    }

    public get machineTestCode(): string {
        return this._machineTestCode;
    }
    public set machineTestCode(value: string) {
        this._machineTestCode = value;
    }

    public get type(): number {
        return this._type;
    }
    public set type(value: number) {
        this._type = value;
    }

    public get queryTime(): Date {
        return this._queryTime;
    }
    public set queryTime(value: Date) {
        this._queryTime = value;
    }

    public get resultTime(): Date {
        return this._resultTime;
    }
    public set resultTime(value: Date) {
        this._resultTime = value;
    }

    public get referenceNumber(): string {
        return this._referenceNumber;
    }
    public set referenceNumber(value: string) {
        this._referenceNumber = value;
    }

    public get sampleNumber(): string {
        return this._sampleNumber;
    }
    public set sampleNumber(value: string) {
        this._sampleNumber = value;
    }

    public get hisNumber(): string {
        return this._hisNumber;
    }
    public set hisNumber(value: string) {
        this._hisNumber = value;
    }

    public get ipNumber(): string {
        return this._ipNumber;
    }
    public set ipNumber(value: string) {
        this._ipNumber = value;
    }

    public get patientInfo(): string {
        return this._patientInfo;
    }
    public set patientInfo(value: string) {
        this._patientInfo = value;
    }

    public get testName(): string {
        return this._testName;
    }
    public set testName(value: string) {
        this._testName = value;
    }

    public get lisTestCode(): string {
        return this._lisTestCode;
    }
    public set lisTestCode(value: string) {
        this._lisTestCode = value;
    }

    public get sampleType(): string {
        return this._sampleType;
    }
    public set sampleType(value: string) {
        this._sampleType = value;
    }

    public get result(): string {
        return this._result;
    }
    public set result(value: string) {
        this._result = value;
    }

    public get formattedResult(): string {
        return this._formattedResult;
    }
    public set formattedResult(value: string) {
        this._formattedResult = value;
    }

    public get unit(): string {
        return this._unit;
    }
    public set unit(value: string) {
        this._unit = value;
    }

    public get remarks(): string {
        return this._remarks;
    }
    public set remarks(value: string) {
        this._remarks = value;
    }

    public get referenceRange(): string {
        return this._referenceRange;
    }
    public set referenceRange(value: string) {
        this._referenceRange = value;
    }

    public get resultIndicator(): number {
        return this._resultIndicator;
    }
    public set resultIndicator(value: number) {
        this._resultIndicator = value;
    }

    public get status(): number {
        return this._status;
    }
    public set status(value: number) {
        this._status = value;
    }

    public get flag(): number {
        return this._flag;
    }
    public set flag(value: number) {
        this._flag = value;
    }

    public get labOrderItem(): number {
        return this._labOrderItem;
    }
    public set labOrderItem(value: number) {
        this._labOrderItem = value;
    }

    public get hisReceiptNumber(): string {
        return this._hisReceiptNumber;
    }
    public set hisReceiptNumber(value: string) {
        this._hisReceiptNumber = value;
    }

    public get hisReceiptDate(): Date {
        return this._hisReceiptDate;
    }
    public set hisReceiptDate(value: Date) {
        this._hisReceiptDate = value;
    }

    public get hisTestAmount(): number {
        return this._hisTestAmount;
    }
    public set hisTestAmount(value: number) {
        this._hisTestAmount = value;
    }

    public get uploadedTime(): Date {
        return this._uploadedTime;
    }
    public set uploadedTime(value: Date) {
        this._uploadedTime = value;
    }

    public get hisPackageName(): string {
        return this._hisPackageName;
    }
    public set hisPackageName(value: string) {
        this._hisPackageName = value;
    }

    public get lablinkMachineId(): number {
        return this._lablinkMachineId;
    }
    public set lablinkMachineId(value: number) {
        this._lablinkMachineId = value;
    }

    public get base64Data(): string {
        return this._base64Data;
    }
    public set base64Data(value: string) {
        this._base64Data = value;
    }

    // Convert object to JSON format
    toJSON() {
        return {
            machineName: this.machineName,
            machineTestCode: this.machineTestCode,
            type: this.type,
            createdTime: this.createdTime,
            queryTime: this.queryTime,
            resultTime: this.resultTime,
            referenceNumber: this.referenceNumber,
            sampleNumber: this.sampleNumber,
            hisNumber: this.hisNumber,
            ipNumber: this.ipNumber,
            patientInfo: this.patientInfo,
            testName: this.testName,
            lisTestCode: this.lisTestCode,
            sampleType: this.sampleType,
            result: this.result,
            formattedResult: this.formattedResult,
            unit: this.unit,
            remarks: this.remarks,
            referenceRange: this.referenceRange,
            resultIndicator: this.resultIndicator,
            status: this.status,
            flag: this.flag,
            labOrderItem: this.labOrderItem,
            hisReceiptNumber: this.hisReceiptNumber,
            hisReceiptDate: this.hisReceiptDate,
            hisTestAmount: this.hisTestAmount,
            uploadedTime: this.uploadedTime,
            hisPackageName: this.hisPackageName,
            lablinkMachineId: this.lablinkMachineId,
            base64Data: this.base64Data,
        };
    }
}
