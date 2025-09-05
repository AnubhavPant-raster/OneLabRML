import { BaseEntity } from "./base-entity";
import { Material } from "./material";
import { MaterialPriceBook } from "./price-book";


export class MaterialPrice extends BaseEntity {

    private _material!: Material;
    private _price!: string;
    private _materialPriceBook!: MaterialPriceBook;
    private _expireTime!: Date;
    private _effectiveTime!: Date;

    public get effectiveTime(): Date {
        return this._effectiveTime;
    }
    public set effectiveTime(value: Date) {
        this._effectiveTime = value;
    }

    public get material(): Material {
        return this._material;
    }
    public set material(value: Material) {
        this._material = value;
    }
    public get price(): string {
        return this._price;
    }
    public set price(value: string) {
        this._price = value;
    }

    public get materialPriceBook(): MaterialPriceBook {
        return this._materialPriceBook;
    }
    public set materialPriceBook(value: MaterialPriceBook) {
        this._materialPriceBook = value;
    }
    public get expireTime(): Date {
        return this._expireTime;
    }
    public set expireTime(value: Date) {
        this._expireTime = value;
    }

    toJSON() {
        const materialPrice = {
            material: this.material,
            price: this.price,
            materialPriceBook: this.materialPriceBook,
            expireTime: this.expireTime,
            effectiveTime: this.effectiveTime
        };
        return Object.assign(materialPrice, this.getBaseEntity());
    }
}