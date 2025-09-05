import { BaseEntity } from './base-entity';

export class MaterialPriceBook extends BaseEntity {
    private _name!: string;
    private _absolutePrice!: boolean;
    private _additivePercent!: number;

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    public get absolutePrice(): boolean {
        return this._absolutePrice;
    }

    public set absolutePrice(absolutePrice: boolean) {
        this._absolutePrice = absolutePrice;
    }

    public get additivePercent(): number {
        return this._additivePercent;
    }

    public set additivePercent(additivePercent: number) {
        this._additivePercent = additivePercent;
    }


    toJSON() {
        const priceBook = {
            name: this.name,
            absolutePrice: this.absolutePrice,
            additivePercent: this.additivePercent
        };
        return Object.assign(priceBook, this.getBaseEntity());
    }
}