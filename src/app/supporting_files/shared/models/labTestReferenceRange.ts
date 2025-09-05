import { BaseEntity } from "./base-entity";
import { LabDepartment } from "./labDepartment";
import { LabEquipment } from "./labEquipment";
import { LabMethodology } from "./labMethodology";
import { LabTest } from "./labTest";

export class LabTestReferenceRange extends BaseEntity {

    private _department!: LabDepartment;
    private _test!: LabTest;
    private _methodology!: LabMethodology;
    private _restrictTo!: number;
    private _equipment!: LabEquipment;
    private _gender!: number;
    private _ageFrom!: number;
    private _ageTo!: number;
    private _resultType!: number;
    private _normalMinimumValue!: number;
    private _normalMaximumValue!: number;
    private _criticalMinimumValue!: number;
    private _criticalMaximumValue!: number;
    private _resultMask!: string;
    private _unitDescription!: string;
    private _fromAgeType!: number;
    private _toAgeType!: number;
    private _description!: string;
    private _state!: number;


    public get state(): number {
        return this._state;
    }
    public set state(value: number) {
        this._state = value;
    }

    public get department(): LabDepartment {
        return this._department;
    }

    public set department(department: LabDepartment) {
        this._department = department;
    }

    public get equipment(): LabEquipment {
        return this._equipment;
    }
    public set equipment(value: LabEquipment) {
        this._equipment = value;
    }

    public get test(): LabTest {
        return this._test;
    }

    public set test(labTest: LabTest) {
        this._test = labTest;
    }

    public get methodology(): LabMethodology {
        return this._methodology;
    }

    public set methodology(labMethodology: LabMethodology) {
        this._methodology = labMethodology;
    }

    public get restrictTo(): number {
        return this._restrictTo;
    }

    public set restrictTo(restrictTo: number) {
        this._restrictTo = restrictTo;
    }

    public get gender(): number {
        return this._gender;
    }

    public set gender(gender: number) {
        this._gender = gender;
    }

    public get ageFrom(): number {
        return this._ageFrom;
    }

    public set ageFrom(ageFrom: number) {
        this._ageFrom = ageFrom;
    }

    public get ageTo(): number {
        return this._ageTo;
    }

    public set ageTo(ageTo: number) {
        this._ageTo = ageTo;
    }

    public get resultType(): number {
        return this._resultType;
    }

    public set resultType(resultType: number) {
        this._resultType = resultType;
    }

    public get normalMinimumValue(): number {
        return this._normalMinimumValue;
    }

    public set normalMinimumValue(normalMinValue: number) {
        this._normalMinimumValue = normalMinValue;
    }

    public get normalMaximumValue(): number {
        return this._normalMaximumValue;
    }

    public set normalMaximumValue(normalMaximumValue: number) {
        this._normalMaximumValue = normalMaximumValue;
    }

    public get criticalMinimumValue(): number {
        return this._criticalMinimumValue;
    }

    public set criticalMinimumValue(criticalMinimumValue: number) {
        this._criticalMinimumValue = criticalMinimumValue;
    }

    public get criticalMaximumValue(): number {
        return this._criticalMaximumValue;
    }

    public set criticalMaximumValue(criticalMaximumValue: number) {
        this._criticalMaximumValue = criticalMaximumValue;
    }

    public get resultMask(): string {
        return this._resultMask;
    }

    public set resultMask(resultMask: string) {
        this._resultMask = resultMask;
    }

    public get unitDescription(): string {
        return this._unitDescription;
    }

    public set unitDescription(unitDescription: string) {
        this._unitDescription = unitDescription;
    }

    public get fromAgeType(): number {
        return this._fromAgeType;
    }

    public set fromAgeType(fromAgeType: number) {
        this._fromAgeType = fromAgeType;
    }

    public get toAgeType(): number {
        return this._toAgeType;
    }

    public set toAgeType(toAgeType: number) {
        this._toAgeType = toAgeType;
    }

    public get description(): string {
        return this._description;
    }

    public set description(description: string) {
        this._description = description;
    }


    toJSON() {
        const labTestReferenceRange = {
            department: this.department,
            test: this.test,
            methodology: this.methodology,
            equipment: this.equipment,
            restrictTo: this.restrictTo,
            gender: this.gender,
            ageFrom: this.ageFrom,
            ageTo: this.ageTo,
            resultType: this.resultType,
            normalMinimumValue: this.normalMinimumValue,
            normalMaximumValue: this.normalMaximumValue,
            criticalMinimumValue: this.criticalMinimumValue,
            criticalMaximumValue: this.criticalMaximumValue,
            resultMask: this.resultMask,
            unitDescription: this.unitDescription,
            fromAgeType: this.fromAgeType,
            toAgeType: this.toAgeType,
            description: this.description,
            state: this.state,

        };
        return Object.assign(labTestReferenceRange, this.getBaseEntity());
    }

}