import { BaseEntity } from "./base-entity";


export class Material extends BaseEntity {

    private _name!: string;
    private _code!: string;
    private _displayName!: string;
    private _type!: number; //0-Service,1-Consumable,2-Resource,3-Procedure,4-Doctor Fee,5-Investigation,6-Room Rent,7-Surgery Fee,8-Anaesthesist Fee,9-Regn. Fee / File Charges
    private _defaultPrice!: number;


    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    public get code(): string {
        return this._code;
    }

    public set code(code: string) {
        this._code = code;
    }

    public get displayName(): string {
        return this._displayName;
    }

    public set displayName(displayName: string) {
        this._displayName = displayName;
    }

    public get type(): number {
        return this._type;
    }

    public set type(type: number) {
        this._type = type;
    }


    public get defaultPrice(): number {
        return this._defaultPrice;
    }

    public set defaultPrice(defaultPrice: number) {
        this._defaultPrice = defaultPrice;
    }



    toJSON() {
        const material = {
            name: this.name,
            code: this.code,
            displayName: this.displayName,
            type: this.type,
            defaultPrice: this.defaultPrice
        };
        return Object.assign(material, this.getBaseEntity());
    }

}