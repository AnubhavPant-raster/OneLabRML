import { BaseEntity } from "./base-entity";

export class Menu extends BaseEntity {

    private _name!: string;
    private _displayName!: string;
    private _order!: number;
    private _icon!: string;
    private _role!: string;
    
    private _url!: string;
    private _parentMenu!: string;
    private _members!: string[];
    private _applicationName!: string;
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

    public get role(): string {
        return this._role;
    }
    public set role(value: string) {
        this._role = value;
    }

    /**
     * Getter displayName
     * @return {string}
     */
    public get displayName(): string {
        return this._displayName;
    }

    /**
     * Setter displayName
     * @param {string} value
     */
    public set displayName(value: string) {
        this._displayName = value;
    }

    /**
     * Getter order
     * @return {number}
     */
    public get order(): number {
        return this._order;
    }

    /**
     * Setter order
     * @param {number} value
     */
    public set order(value: number) {
        this._order = value;
    }

    /**
     * Getter icon
     * @return {string}
     */
    public get icon(): string {
        return this._icon;
    }

    /**
     * Setter icon
     * @param {string} value
     */
    public set icon(value: string) {
        this._icon = value;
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
     * Getter _parentMenu
     * @return {string}
     */
    public get parentMenu(): string {
        return this._parentMenu;
    }

    /**
     * Setter _parentMenu
     * @param {string} value
     */
    public set parentMenu(value: string) {
        this._parentMenu = value;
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
     * Setter applicationName
     * @param {string} value
     */
    public set applicationName(value: string) {
        this._applicationName = value;
    }

    /**
     * Getter selected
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

    /**
     * @description - Method to get Base entiy properties
     */
    toJSON() {
        const menu = {
            name: this.name,
            displayName: this.displayName,
            order: this.order,
            icon: this.icon,
            role:this.role,
            url: this.url,
            parentMenu: this.parentMenu,
            members: this.members,
            applicationName: this.applicationName
        };
        return Object.assign(menu, this.getBaseEntity());
    }
}
