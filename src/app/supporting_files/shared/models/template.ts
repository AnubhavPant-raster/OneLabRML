import { BaseEntity } from './base-entity';

export class LabTemplates extends BaseEntity {
    private _type!: number;
    private _name!: string;
    private _orderNo!: number;

    public get type(): number {
        return this._type;
    }

    public set type(type: number) {
        this._type = type;
    }

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    public get orderNo(): number {
        return this._orderNo;
    }

    public set orderNo(orderNo: number) {
        this._orderNo = orderNo;
    }



    toJSON() {
        const template = {
            type: this.type,
            name: this.name,
            orderNo: this.orderNo
        };
        return Object.assign(template, this.getBaseEntity());
    }



}