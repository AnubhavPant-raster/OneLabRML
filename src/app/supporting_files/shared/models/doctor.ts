import { BaseEntity } from "./base-entity";

export class Doctor extends BaseEntity {
    private _code!: number;
    private _salutation!: string;
    private _firstName!: string;
    private _name!: string;
    private _suffix!: string;
    private _type!: number;
    private _speciality!: string;
    private _clinicName!: string;
    private _mobile1!: string;
    private _address1!: string;
    private _address2!: string;
    private _address3!: string;
    private _city!: string;
    private _phone!: string;
    private _fax!: string;
    private _email!: string;
    private _pincode!: number;
    private _regnNo!: string;

    public get regnNo(): string {
        return this._regnNo;
    }
    public set regnNo(value: string) {
        this._regnNo = value;
    }


    public get code(): number {
        return this._code;
    }

    public set code(code: number) {
        this._code = code;
    }

    public get salutation(): string {
        return this._salutation;
    }

    public set salutation(salutation: string) {
        this._salutation = salutation;
    }

    public get firstName(): string {
        return this._firstName;
    }

    public set firstName(firstName: string) {
        this._firstName = firstName;
    }

    public get name(): string {
        return this._name;
    }

    public set name(fullName: string) {
        this._name = fullName;
    }

    public get suffix(): string {
        return this._suffix;
    }

    public set suffix(suffix: string) {
        this._suffix = suffix;
    }

    public get type(): number {
        return this._type;
    }

    public set type(type: number) {
        this._type = type;
    }

    public get speciality(): string {
        return this._speciality;
    }

    public set speciality(speciality: string) {
        this._speciality = speciality;
    }

    public get clinicName(): string {
        return this._clinicName;
    }

    public set clinicName(clinicName: string) {
        this._clinicName = clinicName;
    }

    public get mobile1(): string {
        return this._mobile1;
    }

    public set mobile1(mobile1: string) {
        this._mobile1 = mobile1;
    }



    public get address1(): string {
        return this._address1;
    }

    public set address1(address1: string) {
        this._address1 = address1;
    }

    public get address2(): string {
        return this._address2;
    }

    public set address2(address2: string) {
        this._address2 = address2;
    }

    public get address3(): string {
        return this._address3;
    }

    public set address3(address3: string) {
        this._address3 = address3;
    }

    public get city(): string {
        return this._city;
    }

    public set city(city: string) {
        this._city = city;
    }

    public get phone(): string {
        return this._phone;
    }

    public set phone(phone: string) {
        this._phone = phone;
    }

    public get fax(): string {
        return this._fax;
    }

    public set fax(fax: string) {
        this._fax = fax;
    }

    public get email(): string {
        return this._email;
    }

    public set email(email: string) {
        this._email = email;
    }

    public get pincode(): number {
        return this._pincode;
    }

    public set pincode(pincode: number) {
        this._pincode = pincode;
    }




    toJSON() {
        const company = {
            name: this.name,
            firstName: this.firstName,
            clinicName: this.clinicName,
            suffix: this.suffix,
            speciality: this.speciality,
            regnNo: this.regnNo,
            address1: this.address1,
            address2: this.address2,
            address3: this.address3,
            city: this.city,
            pincode: this.pincode,
            phone: this.phone,
            fax: this.fax,
            mobile1: this.mobile1,
            email: this.email,
            type: this.type,
            code: this.code,
            salutation: this.salutation
        };
        return Object.assign(company, this.getBaseEntity());
    }






}