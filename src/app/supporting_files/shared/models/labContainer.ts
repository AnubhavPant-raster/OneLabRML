import { BaseEntity } from "./base-entity";


export class LabContainerType extends BaseEntity {


    private _name!: string;
    private _capacity!: number;
    private _drawOrder!: number;
    private _units!: string;
    private _containerImage!: number[];

    public get containerImage(): number[] {
        return this._containerImage;
    }

    public set containerImage(containerImage: number[]) {
        this._containerImage = containerImage
    }

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    public get capacity(): number {
        return this._capacity;
    }

    public set capacity(capacity: number) {
        this._capacity = capacity;
    }

    public get drawOrder(): number {
        return this._drawOrder;
    }

    public set drawOrder(drawOrder: number) {
        this._drawOrder = drawOrder;
    }

    public get units(): string {
        return this._units;
    }

    public set units(units: string) {
        this._units = units;
    }
    toJSON() {
        const container = {
            name: this.name,
            capacity: this.capacity,
            units: this.units,
            drawOrder: this.drawOrder,
            containerImage: this.containerImage
        };
        return Object.assign(container, this.getBaseEntity());
    }
}