import { BaseEntity } from "./base-entity";

export class WardLocation extends BaseEntity {

    private _name!: string;

    public get name(): string {
        return this._name;
    }
    public set name(value: string) {
        this._name = value;
    }

    toJSON() {
        const WardLocation = {
            name: this.name

        };
        return Object.assign(WardLocation, this.getBaseEntity());
    }
}