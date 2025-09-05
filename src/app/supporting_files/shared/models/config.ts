import { BaseEntity } from "./base-entity";

export class Config extends BaseEntity {

    private _key!: string;
    private _value!: string;

    public get value(): string {
        return this._value;
    }
    public set value(value: string) {
        this._value = value;
    }

    public get key(): string {
        return this._key;
    }
    public set key(value: string) {
        this._key = value;
    }


    toJSON() {
        const config = {
            key: this.key,
            value: this.value
        };
        return Object.assign(config, this.getBaseEntity());
    }

}