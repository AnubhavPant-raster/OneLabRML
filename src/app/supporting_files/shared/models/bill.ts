import { BaseEntity, User } from "./base-entity";
import { Company } from "./company";
import { Doctor } from "./doctor";
import { WardLocation } from "./location";

export class Bill extends BaseEntity {

    private _billTime!: Date;
    private _salutation!: string;
    private _patientName!: string;
    private _birthDate!: Date;
    private _age!: number;
    private _ageType!: AgeType;
    private _sex!: Sex;
    private _number!: string;
    private _uhid!: string;
    private _hisOrderNumber!: string;
    private _hisReceiptNumber!: string;
    private _hisReceiptDate!: Date;
    private _hospitalDoctor!: Doctor;
    private _otherDoctor!: string;
    private _phone!: string;
    private _patientReferenceNumber!: string;
    private _foodStyle!: string;
    private _maritalStatus!: string;
    private _smoking!: string;
    private _drinking!: string;
    private _height!: string;
    private _weight!: string;
    private _lmp!: Date;
    private _diagnostics!: string;
    private _pastHistory!: string;
    private _address!: string;
    private _email!: string;
    private _billValue!: number;
    private _paidValue!: number;
    private _status!: BillStatus;
    private _canceled!: boolean;
    private _cancelTime!: Date;
    private _canceledUser!: User;
    private _cancelReason!: string;
    private _company!: Company;
    private _balanceValue!: number;
    private _closedTime!: Date;
    private _exemptedDoctor!: Doctor;
    private _locationInfo!: string;
    private _location!: WardLocation;
    private _discountValue!: number;
    private _edited!: boolean;
    private _rpbNumber!: string;
    private _department!: number;

    public get billTime(): Date {
        return this._billTime;
    }

    public set billTime(value: Date) {
        this._billTime = value;
    }

    public get salutation(): string {
        return this._salutation;
    }

    public set salutation(value: string) {
        this._salutation = value;
    }

    public get patientName(): string {
        return this._patientName;
    }

    public set patientName(value: string) {
        this._patientName = value;
    }

    public get birthDate(): Date {
        return this._birthDate;
    }

    public set birthDate(value: Date) {
        this._birthDate = value;
    }

    public get age(): number {
        return this._age;
    }

    public set age(value: number) {
        this._age = value;
    }

    public get ageType(): AgeType {
        return this._ageType;
    }

    public set ageType(value: AgeType) {
        this._ageType = value;
    }

    public get sex(): Sex {
        return this._sex;
    }

    public set sex(value: Sex) {
        this._sex = value;
    }

    public get number(): string {
        return this._number;
    }

    public set number(value: string) {
        this._number = value;
    }

    public get uhid(): string {
        return this._uhid;
    }

    public set uhid(value: string) {
        this._uhid = value;
    }

    public get hisOrderNumber(): string {
        return this._hisOrderNumber;
    }

    public set hisOrderNumber(value: string) {
        this._hisOrderNumber = value;
    }

    public get hisReceiptNumber(): string {
        return this._hisReceiptNumber;
    }

    public set hisReceiptNumber(value: string) {
        this._hisReceiptNumber = value;
    }

    public get hisReceiptDate(): Date {
        return this._hisReceiptDate;
    }

    public set hisReceiptDate(value: Date) {
        this._hisReceiptDate = value;
    }

    public get hospitalDoctor(): Doctor {
        return this._hospitalDoctor;
    }

    public set hospitalDoctor(value: Doctor) {
        this._hospitalDoctor = value;
    }

    public get otherDoctor(): string {
        return this._otherDoctor;
    }

    public set otherDoctor(value: string) {
        this._otherDoctor = value;
    }

    public get phone(): string {
        return this._phone;
    }

    public set phone(value: string) {
        this._phone = value;
    }

    public get patientReferenceNumber(): string {
        return this._patientReferenceNumber;
    }

    public set patientReferenceNumber(value: string) {
        this._patientReferenceNumber = value;
    }

    public get foodStyle(): string {
        return this._foodStyle;
    }

    public set foodStyle(value: string) {
        this._foodStyle = value;
    }

    public get maritalStatus(): string {
        return this._maritalStatus;
    }

    public set maritalStatus(value: string) {
        this._maritalStatus = value;
    }

    public get smoking(): string {
        return this._smoking;
    }

    public set smoking(value: string) {
        this._smoking = value;
    }

    public get drinking(): string {
        return this._drinking;
    }

    public set drinking(value: string) {
        this._drinking = value;
    }

    public get height(): string {
        return this._height;
    }

    public set height(value: string) {
        this._height = value;
    }

    public get weight(): string {
        return this._weight;
    }

    public set weight(value: string) {
        this._weight = value;
    }

    public get lmp(): Date {
        return this._lmp;
    }

    public set lmp(value: Date) {
        this._lmp = value;
    }

    public get diagnostics(): string {
        return this._diagnostics;
    }

    public set diagnostics(value: string) {
        this._diagnostics = value;
    }

    public get pastHistory(): string {
        return this._pastHistory;
    }

    public set pastHistory(value: string) {
        this._pastHistory = value;
    }

    public get address(): string {
        return this._address;
    }

    public set address(value: string) {
        this._address = value;
    }

    public get email(): string {
        return this._email;
    }

    public set email(value: string) {
        this._email = value;
    }

    public get billValue(): number {
        return this._billValue;
    }

    public set billValue(value: number) {
        this._billValue = value;
    }

    public get paidValue(): number {
        return this._paidValue;
    }

    public set paidValue(value: number) {
        this._paidValue = value;
    }

    public get status(): BillStatus {
        return this._status;
    }

    public set status(value: BillStatus) {
        this._status = value;
    }

    public get canceled(): boolean {
        return this._canceled;
    }

    public set canceled(value: boolean) {
        this._canceled = value;
    }

    public get cancelTime(): Date {
        return this._cancelTime;
    }

    public set cancelTime(value: Date) {
        this._cancelTime = value;
    }

    public get canceledUser(): User {
        return this._canceledUser;
    }

    public set canceledUser(value: User) {
        this._canceledUser = value;
    }

    public get cancelReason(): string {
        return this._cancelReason;
    }

    public set cancelReason(value: string) {
        this._cancelReason = value;
    }

    public get company(): Company {
        return this._company;
    }

    public set company(value: Company) {
        this._company = value;
    }

    public get balanceValue(): number {
        return this._balanceValue;
    }

    public set balanceValue(value: number) {
        this._balanceValue = value;
    }

    public get closedTime(): Date {
        return this._closedTime;
    }

    public set closedTime(value: Date) {
        this._closedTime = value;
    }

    public get exemptedDoctor(): Doctor {
        return this._exemptedDoctor;
    }

    public set exemptedDoctor(value: Doctor) {
        this._exemptedDoctor = value;
    }

    public get locationInfo(): string {
        return this._locationInfo;
    }

    public set locationInfo(value: string) {
        this._locationInfo = value;
    }

    public get location(): WardLocation {
        return this._location;
    }

    public set location(value: WardLocation) {
        this._location = value;
    }

    public get discountValue(): number {
        return this._discountValue;
    }

    public set discountValue(value: number) {
        this._discountValue = value;
    }

    public get edited(): boolean {
        return this._edited;
    }

    public set edited(value: boolean) {
        this._edited = value;
    }

    public get rpbNumber(): string {
        return this._rpbNumber;
    }

    public set rpbNumber(value: string) {
        this._rpbNumber = value;
    }

    public get department(): number {
        return this._department;
    }
    public set department(value: number) {
        this._department = value;
    }

    toJSON() {
        const bill = {
            billTime: this.billTime,
            salutation: this.salutation,
            patientName: this.patientName,
            birthDate: this.birthDate,
            age: this.age,
            ageType: this.ageType,
            sex: this.sex,
            number: this.number,
            uhid: this.uhid,
            hisOrderNumber: this.hisOrderNumber,
            hisReceiptNumber: this.hisReceiptNumber,
            hisReceiptDate: this.hisReceiptDate,
            hospitalDoctor: this.hospitalDoctor,
            otherDoctor: this.otherDoctor,
            phone: this.phone,
            patientReferenceNumber: this.patientReferenceNumber,
            foodStyle: this.foodStyle,
            maritalStatus: this.maritalStatus,
            smoking: this.smoking,
            drinking: this.drinking,
            height: this.height,
            weight: this.weight,
            lmp: this.lmp,
            diagnostics: this.diagnostics,
            pastHistory: this.pastHistory,
            address: this.address,
            email: this.email,
            billValue: this.billValue,
            paidValue: this.paidValue,
            status: this.status,
            canceled: this.canceled,
            cancelTime: this.cancelTime,
            canceledUser: this.canceledUser,
            cancelReason: this.cancelReason,
            company: this.company,
            balanceValue: this.balanceValue,
            closedTime: this.closedTime,
            exemptedDoctor: this.exemptedDoctor,
            locationInfo: this.locationInfo,
            location: this.location,
            discountValue: this.discountValue,
            edited: this.edited,
            rpbNumber: this.rpbNumber,
            department: this.department
        };
        return Object.assign(bill, this.getBaseEntity());
    }
}

enum AgeType {
    YEAR,
    MONTH,
    DAY
}

enum Sex {
    MALE,
    FEMALE,
    OTHERS
}

enum BillStatus {
    OPEN,
    PARTIAL,
    CLOSED
}