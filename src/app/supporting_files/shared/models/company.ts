import { BaseEntity } from './base-entity';
import { MaterialPriceBook } from './price-book';

export class Company extends BaseEntity {


    private _name!: string;
    private _address1!: string;
    private _address2!: string;
    private _address3!: string;
    private _city!: string;
    private _pincode!: string;
    private _phone!: string;
    private _fax!: string;
    private _contactPerson!: string;
    private _contactPersonMobile!: string;
    private _designation!: string;
    private _email!: string;
    private _discountPercent!: number;
    private _materialPriceBook!: MaterialPriceBook;
    private _type!: number;
    private _allowReferenceNo!: boolean;
    private _exempted!: boolean;
    private _exemptedDoctor!: boolean;


    public get name(): string {
        return this._name;
    }
    public set name(value: string) {
        this._name = value;
    }

    public get address1(): string {
        return this._address1;
    }
    public set address1(value: string) {
        this._address1 = value;
    }

    public get address2(): string {
        return this._address2;
    }
    public set address2(value: string) {
        this._address2 = value;
    }

    public get address3(): string {
        return this._address3;
    }
    public set address3(value: string) {
        this._address3 = value;
    }

    public get city(): string {
        return this._city;
    }
    public set city(value: string) {
        this._city = value;
    }

    public get pincode(): string {
        return this._pincode;
    }
    public set pincode(value: string) {
        this._pincode = value;
    }

    public get phone(): string {
        return this._phone;
    }
    public set phone(value: string) {
        this._phone = value;
    }

    public get fax(): string {
        return this._fax;
    }
    public set fax(value: string) {
        this._fax = value;
    }

    public get contactPerson(): string {
        return this._contactPerson;
    }
    public set contactPerson(value: string) {
        this._contactPerson = value;
    }

    public get contactPersonMobile(): string {
        return this._contactPersonMobile;
    }
    public set contactPersonMobile(value: string) {
        this._contactPersonMobile = value;
    }

    public get designation(): string {
        return this._designation;
    }
    public set designation(value: string) {
        this._designation = value;
    }

    public get email(): string {
        return this._email;
    }
    public set email(value: string) {
        this._email = value;
    }
    public get discountPercent(): number {
        return this._discountPercent;
    }
    public set discountPercent(value: number) {
        this._discountPercent = value;
    }

    public get materialPriceBook(): MaterialPriceBook {
        return this._materialPriceBook;
    }
    public set materialPriceBook(value: MaterialPriceBook) {
        this._materialPriceBook = value;
    }

    public get type(): number {
        return this._type;
    }
    public set type(value: number) {
        this._type = value;
    }

    public get allowReferenceNo(): boolean {
        return this._allowReferenceNo;
    }
    public set allowReferenceNo(value: boolean) {
        this._allowReferenceNo = value;
    }

    public get exempted(): boolean {
        return this._exempted;
    }
    public set exempted(value: boolean) {
        this._exempted = value;
    }

    public get exemptedDoctor(): boolean {
        return this._exemptedDoctor;
    }
    public set exemptedDoctor(value: boolean) {
        this._exemptedDoctor = value;
    }

    toJSON() {
        const company = {
            name: this.name,
            address1: this.address1,
            address2: this.address2,
            address3: this.address3,
            city: this.city,
            pincode: this.pincode,
            phone: this.phone,
            email: this.email,
            fax: this.fax,
            contactPerson: this.contactPerson,
            designation: this.designation,
            contactPersonMobile: this.contactPersonMobile,
            discountPercent: this.discountPercent,
            materialPriceBook: this.materialPriceBook,
            type: this.type,
            allowReferenceNo: this.allowReferenceNo,
            exempted: this.exempted,
            exemptedDoctor: this.exemptedDoctor,
        };
        return Object.assign(company, this.getBaseEntity());
    }

}
