import { BaseEntity } from './base-entity';

export class LabResampleReason extends BaseEntity {

    private _description!: string;

    public get description(): string {
        return this._description;
    }

    public set description(description: string) {
        this._description = description;
    }

    toJSON() {
        const methodology = {
            description: this.description
        };
        return Object.assign(methodology, this.getBaseEntity());

    }

}