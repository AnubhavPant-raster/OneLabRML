import { Menu } from "./menu";
import { Resource } from "./resource";

export class MenuResourceDto {

    private _menu!: Menu;
    private _resourceList!: Resource[];

    /**
     * Getter menu
     * @return {Menu}
     */
    public get menu(): Menu {
        return this._menu;
    }

    /**
     * Setter menu
     * @param {Menu} value
     */
    public set menu(value: Menu) {
        this._menu = value;
    }

    /**
     * Getter resourceList
     * @return {Resource[]}
     */
    public get resourceList(): Resource[] {
        return this._resourceList;
    }

    /**
     * Setter resourceList
     * @param {Resource[]} value
     */
    public set resourceList(value: Resource[]) {
        this._resourceList = value;
    }

    /** @description - Method to customizes JSON stringification behavior. */
    toJSON() {
        return {
            menu: this.menu,
            resourceList: this.resourceList
        };
    }

}
