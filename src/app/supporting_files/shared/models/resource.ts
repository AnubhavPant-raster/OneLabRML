import { BaseEntity } from "./base-entity";

export class Resource extends BaseEntity {

    private _name!: string;
    private _url!: string;
    private _permissionType!: string;
    private _members!: string[];
    private _applicationName!: string;
    private _menuId!: string;
    private _selected = false;

    constructor() {
        super();
    }

    /**
     * Getter name
     * @return {string}
     */
    public get name(): string {
        return this._name;
    }

    /**
     * Setter name
     * @param {string} value
     */
    public set name(value: string) {
        this._name = value;
    }

    /**
     * Getter url
     * @return {string}
     */
    public get url(): string {
        return this._url;
    }

    /**
     * Setter url
     * @param {string} value
     */
    public set url(value: string) {
        this._url = value;
    }

    /**
     * Getter permissionType
     * @return {string}
     */
    public get permissionType(): string {
        return this._permissionType;
    }

    /**
     * Setter permissionType
     * @param {string} value
     */
    public set permissionType(value: string) {
        this._permissionType = value;
    }

    /**
     * Getter members
     * @return {string[]}
     */
    public get members(): string[] {
        return this._members;
    }

    /**
     * Setter members
     * @param {string[]} value
     */
    public set members(value: string[]) {
        this._members = value;
    }

    /**
     * Getter applicationName
     * @return {string}
     */
    public get applicationName(): string {
        return this._applicationName;
    }

    /**
     * Setter applicationId
     * @param {string} value
     */
    public set applicationName(value: string) {
        this._applicationName = value;
    }

    /**
     * Getter menuId
     * @return {string}
     */
    public get menuId(): string {
        return this._menuId;
    }

    /**
     * Setter menuId
     * @param {string} value
     */
    public set menuId(value: string) {
        this._menuId = value;
    }

    /**
     * Getter  selected
     * @return {boolean}
     */
    public get selected(): boolean {
        return this._selected;
    }

    /**
     * Setter selected
     * @param {boolean} value
     */
    public set selected(value: boolean) {
        this._selected = value;
    }

    /** @description - Method to customizes JSON stringification behavior. */
    toJSON() {
        const resource = {
            name: this.name,
            url: this.url,
            permissionType: this.permissionType,
            members: this.members,
            applicationName: this.applicationName,
            menuId: this.menuId
        };
        return Object.assign(resource, this.getBaseEntity());
    }
}