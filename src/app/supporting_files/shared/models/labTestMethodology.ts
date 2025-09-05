import { BaseEntity } from "./base-entity";
import { LabDepartment } from "./labDepartment";
import { LabEquipment } from "./labEquipment";
import { LabMethodology } from "./labMethodology";
import { LabTest } from "./labTest";

export class LabTestMethodology extends BaseEntity {

    private _name!: string;
    private _department!: LabDepartment;
    private _test!: LabTest;
    private _equipment!: LabEquipment;
    private _methodology!: LabMethodology;
    private _machineTestCode!: string;
    private _priority!: number;
    private _resultType!: number;
    private _options!: string;
    private _prefix!: string;
    private _suffix!: string;
    private _unitDescription!: string;
    private _restrictTo!: number;
    private _staticReference!: boolean;
    private _referenceDescription!: string;
    private _equipmentName!: string;

    public get name(): string {
        return this._name
    }

    public set name(name: string) {
        this._name = name;
    }

    public get department(): LabDepartment {
        return this._department;
    }

    public set department(labDepartment: LabDepartment) {
        this._department = labDepartment;
    }

    public get test(): LabTest {
        return this._test;
    }

    public set test(labTest: LabTest) {
        this._test = labTest;
    }

    public get equipment(): LabEquipment {
        return this._equipment;
    }

    public set equipment(labEquipment: LabEquipment) {
        this._equipment = labEquipment;
    }

    public get methodology(): LabMethodology {
        return this._methodology;
    }

    public set methodology(labMethodology: LabMethodology) {
        this._methodology = labMethodology;
    }

    public get machineTestCode(): string {
        return this._machineTestCode;
    }

    public set machineTestCode(machineTestCode: string) {
        this._machineTestCode = machineTestCode;
    }

    public get priority(): number {
        return this._priority;
    }

    public set priority(priority: number) {
        this._priority = priority;
    }

    public get resultType(): number {
        return this._resultType;
    }

    public set resultType(resultType: number) {
        this._resultType = resultType;
    }

    public get options(): string {
        return this._options;
    }

    public set options(options: string) {
        this._options = options;
    }

    public get prefix(): string {
        return this._prefix;
    }

    public set prefix(prefix: string) {
        this._prefix = prefix;
    }

    public get suffix(): string {
        return this._suffix;
    }

    public set suffix(suffix: string) {
        this._suffix = suffix;
    }

    public get unitDescription(): string {
        return this._unitDescription;
    }

    public set unitDescription(unitDescription: string) {
        this._unitDescription = unitDescription;
    }

    public get restrictTo(): number {
        return this._restrictTo;
    }

    public set restrictTo(restrictTo: number) {
        this._restrictTo = restrictTo;
    }

    public get staticReference(): boolean {
        return this._staticReference;
    }

    public set staticReference(staticReference: boolean) {
        this._staticReference = staticReference;
    }

    public get referenceDescription(): string {
        return this._referenceDescription;
    }

    public set referenceDescription(referenceDescription: string) {
        this._referenceDescription = referenceDescription;
    }

    public get equipmentName(): string {
        return this._equipmentName;
    }

    public set equipmentName(equipmentName: string) {
        this._equipmentName = equipmentName;
    }


    toJSON() {
        const labTestMethodology = {
            name: this.name,
            department: this.department,
            test: this.test,
            equipment: this.equipment,
            methodology: this.methodology,
            machineTestCode: this.machineTestCode,
            resultType: this.resultType,
            priority: this.priority,
            options: this.options,
            prefix: this.prefix,
            suffix: this.suffix,
            unitDescription: this.unitDescription,
            restrictTo: this.restrictTo,
            staticReference: this.staticReference,
            referenceDescription: this.referenceDescription,

        };
        return Object.assign(labTestMethodology, this.getBaseEntity());
    }


}