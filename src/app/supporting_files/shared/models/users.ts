import { BaseEntity } from './base-entity';
import { LabDepartment } from './labDepartment';
import { UserGroup } from './userGroup';

export class Users extends BaseEntity {


    private _username!: string;
    private _password!: string;
    private _type!: number;
    private _displayName!: string;
    private _usergroup!: UserGroup;
    private _themeColor!: string;
    private _department!: LabDepartment;
    private _signatureImage!: number[];


    public get signatureImage(): number[] {
        return this._signatureImage;
    }
    public set signatureImage(value: number[]) {
        this._signatureImage = value;
    }

    public get department(): LabDepartment {
        return this._department;
    }
    public set department(value: LabDepartment) {
        this._department = value;
    }

    public get themeColor(): string {
        return this._themeColor;
    }
    public set themeColor(value: string) {
        this._themeColor = value;
    }


    public get usergroup(): UserGroup {
        return this._usergroup;
    }
    public set usergroup(value: UserGroup) {
        this._usergroup = value;
    }

    public get username(): string {
        return this._username;
    }

    public set username(userName: string) {
        this._username = userName;
    }

    public get password(): string {
        return this._password;
    }

    public set password(password: string) {
        this._password = password;
    }


    public get type(): number {
        return this._type;
    }

    public set type(type: number) {
        this._type = type;
    }

    public get displayName(): string {
        return this._displayName;
    }

    public set displayName(displayName: string) {
        this._displayName = displayName;
    }



    toJSON() {
        const users = {
            username: this.username,
            password: this.password,
            type: this.type,
            displayName: this.displayName,
            usergroup: this.usergroup,
            themeColor: this.themeColor,
            department: this.department,
            signatureImage: this.signatureImage

        };
        return Object.assign(users, this.getBaseEntity());
    }
}