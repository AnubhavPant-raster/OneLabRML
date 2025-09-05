import { BaseEntity } from "./base-entity";
import { LabContainerType } from "./labContainer";
import { LabDepartment } from "./labDepartment";
import { LabSampleType } from "./labSampletype";

export class LabTest extends BaseEntity {
    
    private _code!: string;
    private _name!: string;
    private _printText!: string;
    private _qty!: number;
    private _unit!: string;
    private _restrictResult!: boolean;
    private _calculatedResult!: boolean;
    private _formula!: string;
    private _remarks!: string;
    private _outsourced!: boolean;
    private _displayOrder!: number;
    private _selected!: boolean;
    private _modified!: boolean;
    private _sampleType!: LabSampleType;
    private _loincCode!: string;
    private _department!: LabDepartment;
    private _containerType!: LabContainerType;


    public get outsourced(): boolean {
        return this._outsourced;
    }
    public set outsourced(value: boolean) {
        this._outsourced = value;
    }

    public get code(): string {
        return this._code;
    }

    public set code(code: string) {
        this._code = code;
    }

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    public get printText(): string {
        return this._printText;
    }

    public set printText(printText: string) {
        this._printText = printText;
    }

    public get qty(): number {
        return this._qty;
    }

    public set qty(qty: number) {
        this._qty = qty;
    }

    public get unit(): string {
        return this._unit;
    }

    public set unit(unit: string) {
        this._unit = unit;
    }

    public get restrictResult(): boolean {
        return this._restrictResult;
    }

    public set restrictResult(restrictResult: boolean) {
        this._restrictResult = restrictResult;
    }

    public get calculatedResult(): boolean {
        return this._calculatedResult;
    }

    public set calculatedResult(calculatedResult: boolean) {
        this._calculatedResult = calculatedResult;
    }

    public get formula(): string {
        return this._formula;
    }

    public set formula(formula: string) {
        this._formula = formula;
    }

    public get remarks(): string {
        return this._remarks;
    }

    public set remarks(remarks: string) {
        this._remarks = remarks;
    }

    public get displayOrder(): number {
        return this._displayOrder;
    }

    public set displayOrder(displayOrder: number) {
        this._displayOrder = displayOrder;
    }

    public get selected(): boolean {
        return this._selected;
    }

    public set selected(selected: boolean) {
        this._selected = selected;
    }

    public get modified(): boolean {
        return this._modified;
    }

    public set modified(modified: boolean) {
        this._modified = modified;
    }

    public get sampleType(): LabSampleType {
        return this._sampleType;
    }

    public set sampleType(labSampletype: LabSampleType) {
        this._sampleType = labSampletype;
    }

    public get loincCode(): string {
        return this._loincCode;
    }

    public set loincCode(loincCode: string) {
        this._loincCode = loincCode;
    }

    public get department(): LabDepartment {
        return this._department;
    }

    public set department(labDepartment: LabDepartment) {
        this._department = labDepartment;
    }

    public get containerType(): LabContainerType {
        return this._containerType;
    }

    public set containerType(labContainerType: LabContainerType) {
        this._containerType = labContainerType;
    }


    toJSON() {
        const labTest = {
            code: this.code,
            name: this.name,
            printText: this.printText,
            qty: this.qty,
            unit: this.unit,
            retrictResult: this.restrictResult,
            calculatedResult: this.calculatedResult,
            formula: this.formula,
            remarks: this.remarks,
            displayOrder: this.displayOrder,
            selected: this.selected,
            modified: this.modified,
            sampleType: this.sampleType,
            loincCode: this.loincCode,
            department: this.department,
            containerType: this.containerType
        };
        return Object.assign(labTest, this.getBaseEntity());
    }

}