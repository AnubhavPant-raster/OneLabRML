import { BaseEntity } from "./base-entity";
import { Bill } from "./bill";
import { Material } from "./material";

export class BillItem extends BaseEntity {

    private _state!: string;
    private _bill!: Bill;
    private _material!: Material;
    private _materialName!: string;
    private _materialType!: number;
    private _qty!: number;
    private _basicPrice!: number;
    private _itemValue!: number;
    private _status!: number;
    private _workOrderId!: number;


    public get state(): string {
        return this._state;
    }
    public set state(value: string) {
        this._state = value;
    }
    public get bill(): Bill {
        return this._bill;
    }
    public set bill(value: Bill) {
        this._bill = value;
    }

    public get material(): Material {
        return this._material;
    }
    public set material(value: Material) {
        this._material = value;
    }

    public get materialName(): string {
        return this._materialName;
    }
    public set materialName(value: string) {
        this._materialName = value;
    }


    public get materialType(): number {
        return this._materialType;
    }
    public set materialType(value: number) {
        this._materialType = value;
    }


    public get qty(): number {
        return this._qty;
    }
    public set qty(value: number) {
        this._qty = value;
    }


    public get basicPrice(): number {
        return this._basicPrice;
    }
    public set basicPrice(value: number) {
        this._basicPrice = value;
    }


    public get itemValue(): number {
        return this._itemValue;
    }
    public set itemValue(value: number) {
        this._itemValue = value;
    }


    public get status(): number {
        return this._status;
    }
    public set status(value: number) {
        this._status = value;
    }


    public get workOrderId(): number {
        return this._workOrderId;
    }
    public set workOrderId(value: number) {
        this._workOrderId = value;
    }


    toJSON() {
        const billItem = {
            state: this.state,
            bill: this.bill,
            material: this.material,
            materialName: this.materialName,
            materialType: this.materialType,
            qty: this.qty,
            basicPrice: this.basicPrice,
            itemValue: this.itemValue,
            status: this.status,
            workOrderId: this.workOrderId,

        };
        return Object.assign(billItem, this.getBaseEntity());
    }

}