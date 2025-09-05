import { BaseEntity } from "./base-entity";
import { Bill } from "./bill";
import { BillItem } from "./bill-item";

export class BillDetails extends BaseEntity {
    private _bill!: Bill;
    private _billItems!: BillItem[];


    public get bill(): Bill {
        return this._bill;
    }
    public set bill(value: Bill) {
        this._bill = value;
    }

    public get billItems(): BillItem[] {
        return this._billItems;
    }
    public set billItems(value: BillItem[]) {
        this._billItems = value;
    }

    toJSON() {
        const billDetails = {
            bill: this.bill,
            billItems: this.billItems

        };
        return Object.assign(billDetails, this.getBaseEntity());
    }
}