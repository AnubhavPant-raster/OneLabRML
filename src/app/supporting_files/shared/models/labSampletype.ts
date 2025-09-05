import { BaseEntity } from './base-entity';

export class LabSampleType extends BaseEntity {
    private _name!: string;
    private _code!: string;

    public get code(): string {
        return this._code;
    }

    public set code(code: string) {
        this._code = code;
    }

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }

    toJSON() {
        const sampletype = {
            name: this.name,
            code: this.code
        };
        return Object.assign(sampletype, this.getBaseEntity());
    }
}