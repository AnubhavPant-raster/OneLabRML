import { Menu } from "./menu";
import { MenuResourceDto } from "./menu-resource-dto";


export class MenuDto {

    private _menu!: Menu;
    private _subMenuList!: Menu[];
    private _subMenuResourceDtoList!: MenuResourceDto[];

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
     * Getter subMenuList
     * @return {Menu[]}
     */
    public get subMenuList(): Menu[] {
        return this._subMenuList;
    }

    /**
     * Setter subMenuList
     * @param {Menu[]} value
     */
    public set subMenuList(value: Menu[]) {
        this._subMenuList = value;
    }


    /**
     * Getter subMenuResourceDtoList
     * @return {MenuResourceDto[]}
     */
    public get subMenuResourceDtoList(): MenuResourceDto[] {
        return this._subMenuResourceDtoList;
    }

    /**
     * Setter subMenuResourceDtoList
     * @param {MenuResourceDto[]} value
     */
    public set subMenuResourceDtoList(value: MenuResourceDto[]) {
        this._subMenuResourceDtoList = value;
    }

    /** @description - Method to customizes JSON stringification behavior. */
    toJSON() {
        return {
            menu: this.menu,
            subMenuList: this.subMenuList,
            subMenuResourceDtoList: this.subMenuResourceDtoList
        };
    }
}
