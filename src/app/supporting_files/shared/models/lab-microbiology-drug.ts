import { BaseEntity } from "./base-entity";
import { LabEquipment } from "./labEquipment";


export class LabMicroBiologyDrug extends BaseEntity {


    private _name!: string;
    private _machineCode!: string;
    private _manuallyCreated!: boolean;
    private _equipment!: LabEquipment;


    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    public get machineCode(): string {
        return this._machineCode;
    }

    public set machineCode(machineCode: string) {
        this._machineCode = machineCode;
    }

    public get manuallyCreated(): boolean {
        return this._manuallyCreated;
    }

    public set manuallyCreated(manuallyCreated: boolean) {
        this._manuallyCreated = manuallyCreated;
    }

    public get equipment(): LabEquipment {
        return this._equipment;
    }

    public set equipment(equipment: LabEquipment) {
        this._equipment = equipment;
    }

    toJSON() {
        const microBiologyDrug = {
            name: this.name,
            machineCode: this.machineCode,
            manuallyCreated: this.manuallyCreated,
            equipment: this.equipment
        };
        return Object.assign(microBiologyDrug, this.getBaseEntity());
    }

}