import { BaseEntity } from "./base-entity";
import { Material } from './material';
import { LabDepartment } from './labDepartment';
import { LabTest } from './labTest';
import { LabSampleType } from './labSampletype';


export class LabMaterialTest extends BaseEntity {

    private _material!: Material;
    private _subMaterial!: Material;
    private _department!: LabDepartment;
    private _test!: LabTest;
    private _sampleType!: LabSampleType;
    private _grouped!: boolean;
    

    public get material(): Material {
        return this._material;
    }

    public set material(material: Material) {
        this._material = material;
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

    public get sampleType(): LabSampleType {
        return this._sampleType;
    }

    public set sampleType(labSampleType: LabSampleType) {
        this._sampleType = labSampleType;
    }

    public is_grouped(): boolean {
        return this._grouped;
    }

    public set grouped(grouped: boolean) {
        this._grouped = grouped;
    }

    public get subMaterial(): Material {
        return this._subMaterial;
    }

    public set subMaterial(subMaterial: Material) {
        this._subMaterial = subMaterial;
    }

    toJSON() {
        const labMaterialTest = {
            material: this.material,
            department: this.department,
            test: this.test,
            sampleType: this.sampleType,
            grouped: this.grouped,
            subMaterial: this.subMaterial
        };
        return Object.assign(labMaterialTest, this.getBaseEntity());
    }


}
