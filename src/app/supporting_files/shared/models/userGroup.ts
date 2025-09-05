import { BaseEntity } from "./base-entity";

export class UserGroup extends BaseEntity {

    private _name!: string;


    public get name(): string {
        return this._name;
    }
    public set name(value: string) {
        this._name = value;
    }


    toJSON() {
        const users = {
            name: this.name,
        };
        return Object.assign(users, this.getBaseEntity());
    }

}