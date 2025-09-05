import { BaseEntity } from "./base-entity";
import { LabContainerType } from "./labContainer";
import { LabDepartment } from "./labDepartment";
import { LabSampleType } from "./labSampletype";
import { LabTest } from "./labTest";

export class SamplingTestDto extends BaseEntity {

    private _department!: LabDepartment;
    public get department(): LabDepartment {
        return this._department;
    }
    public set department(value: LabDepartment) {
        this._department = value;
    }
    private _code!: string;
    public get code(): string {
        return this._code;
    }
    public set code(value: string) {
        this._code = value;
    }
    private _sampleType!: LabSampleType;
    public get sampleType(): LabSampleType {
        return this._sampleType;
    }
    public set sampleType(value: LabSampleType) {
        this._sampleType = value;
    }
    private _container!: LabContainerType;
    public get container(): LabContainerType {
        return this._container;
    }
    public set container(value: LabContainerType) {
        this._container = value;
    }
    private _test!: LabTest;
    public get test(): LabTest {
        return this._test;
    }
    public set test(value: LabTest) {
        this._test = value;
    }
    private _stat!: boolean;
    public get stat(): boolean {
        return this._stat;
    }
    public set stat(value: boolean) {
        this._stat = value;
    }
    private _selected!: boolean;
    public get selected(): boolean {
        return this._selected;
    }
    public set selected(value: boolean) {
        this._selected = value;
    }

    private _billItemId!: number;
    public get billItemId(): number {
        return this._billItemId;
    }
    public set billItemId(value: number) {
        this._billItemId = value;
    }

    toJSON() {
        const samplingTestDto = {
            department: this.department,
            code: this.code,
            sampleType: this.sampleType,
            container: this.container,
            test: this.test,
            stat: this.stat,
            selected: this.selected,
            billItemId: this.billItemId
        };
        return Object.assign(samplingTestDto, this.getBaseEntity());
    }


}