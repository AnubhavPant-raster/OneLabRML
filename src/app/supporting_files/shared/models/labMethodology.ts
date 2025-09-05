import { BaseEntity } from './base-entity';

export class LabMethodology extends BaseEntity {
    private _name!: string;

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    toJSON() {
        const methodology = {
            name: this.name
        };
        return Object.assign(methodology, this.getBaseEntity());

    }
}