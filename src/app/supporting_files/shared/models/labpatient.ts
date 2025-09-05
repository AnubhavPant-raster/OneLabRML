import { BaseEntity, User } from "./base-entity";
import { Bill } from "./bill";
import { Company } from "./company";
import { Doctor } from "./doctor";
import { Users } from "./users";

export class LabPatient extends BaseEntity {

    private _number!: string;
    private _type!: number;
    private _patientName!: string;
    private _dob!: Date;
    private _patientAge!: number;
    private _patientSex!: string;
    private _referralDoctor!: Doctor;
    private _customer!: Company;
    private _remarks!: string;
    private _billNumber!: string;
    private _bill!: Bill;
    private _patientReferenceNumber!: string;
    private _referralDoctorName!: string;
    private _foodStyle!: string;
    private _maritalStatus!: string;
    private _smoking!: string;
    private _drinking!: string;
    private _height!: string;
    private _weight!: string;
    private _lmp!: string;
    private _diagnostics!: string;
    private _pastHistory!: string;
    private _patientType!: string;
    private _visitNumber!: string;
    private _roomNumber!: string;
    private _wardname!: string;
    private _bedNumber!: string;
    private _comment!: string;
    private _status!: number;
    private _printCount!: number;
    private _ageType!: number;
    private _isAuthorized!: boolean;
    private _client!: Company;
    private _authorizedUser!: Users;


    public get client(): Company {
        return this._client;
    }
    public set client(value: Company) {
        this._client = value;
    }

    public get isAuthorized(): boolean {
        return this._isAuthorized;
    }
    public set isAuthorized(value: boolean) {
        this._isAuthorized = value;
    }

    public get ageType(): number {
        return this._ageType;
    }
    public set ageType(value: number) {
        this._ageType = value;
    }

    public get comment(): string {
        return this._comment;
    }
    public set comment(value: string) {
        this._comment = value;
    }

    public get bedNumber(): string {
        return this._bedNumber;
    }
    public set bedNumber(value: string) {
        this._bedNumber = value;
    }

    public get pastHistory(): string {
        return this._pastHistory;
    }
    public set pastHistory(value: string) {
        this._pastHistory = value;
    }

    public get diagnostics(): string {
        return this._diagnostics;
    }
    public set diagnostics(value: string) {
        this._diagnostics = value;
    }

    public get lmp(): string {
        return this._lmp;
    }
    public set lmp(value: string) {
        this._lmp = value;
    }

    public get weight(): string {
        return this._weight;
    }
    public set weight(value: string) {
        this._weight = value;
    }

    public get height(): string {
        return this._height;
    }
    public set height(value: string) {
        this._height = value;
    }

    public get drinking(): string {
        return this._drinking;
    }
    public set drinking(value: string) {
        this._drinking = value;
    }

    public get smoking(): string {
        return this._smoking;
    }
    public set smoking(value: string) {
        this._smoking = value;
    }

    public get maritalStatus(): string {
        return this._maritalStatus;
    }
    public set maritalStatus(value: string) {
        this._maritalStatus = value;
    }

    public get foodStyle(): string {
        return this._foodStyle;
    }
    public set foodStyle(value: string) {
        this._foodStyle = value;
    }

    public get bill(): Bill {
        return this._bill;
    }
    public set bill(value: Bill) {
        this._bill = value;
    }


    public get remarks(): string {
        return this._remarks;
    }
    public set remarks(value: string) {
        this._remarks = value;
    }

    public get number(): string {
        return this._number;
    }
    public set number(value: string) {
        this._number = value;
    }

    public get type(): number {
        return this._type;
    }
    public set type(value: number) {
        this._type = value;
    }

    public get patientName(): string {
        return this._patientName;
    }
    public set patientName(value: string) {
        this._patientName = value;
    }

    public get patientReferenceNumber(): string {
        return this._patientReferenceNumber;
    }
    public set patientReferenceNumber(value: string) {
        this._patientReferenceNumber = value;
    }

    public get customer(): Company {
        return this._customer;
    }
    public set customer(value: Company) {
        this._customer = value;
    }

    public get dob(): Date {
        return this._dob;
    }
    public set dob(value: Date) {
        this._dob = value;
    }

    public get patientAge(): number {
        return this._patientAge;
    }
    public set patientAge(value: number) {
        this._patientAge = value;
    }

    public get patientSex(): string {
        return this._patientSex;
    }
    public set patientSex(value: string) {
        this._patientSex = value;
    }

    public get referralDoctor(): Doctor {
        return this._referralDoctor;
    }
    public set referralDoctor(value: Doctor) {
        this._referralDoctor = value;
    }

    public get referralDoctorName(): string {
        return this._referralDoctorName;
    }
    public set referralDoctorName(value: string) {
        this._referralDoctorName = value;
    }

    public get status(): number {
        return this._status;
    }
    public set status(value: number) {
        this._status = value;
    }
    public get printCount(): number {
        return this._printCount;
    }
    public set printCount(value: number) {
        this._printCount = value;
    }

    public get patientType(): string {
        return this._patientType;
    }
    public set patientType(value: string) {
        this._patientType = value;
    }

    public get visitNumber(): string {
        return this._visitNumber;
    }
    public set visitNumber(value: string) {
        this._visitNumber = value;
    }

    public get roomNumber(): string {
        return this._roomNumber;
    }
    public set roomNumber(value: string) {
        this._roomNumber = value;
    }

    public get wardname(): string {
        return this._wardname;
    }
    public set wardname(value: string) {
        this._wardname = value;
    }


    public get billNumber(): string {
        return this._billNumber;
    }
    public set billNumber(value: string) {
        this._billNumber = value;
    }


    public get authorizedUser(): Users {
        return this._authorizedUser;
    }
    public set authorizedUser(value: Users) {
        this._authorizedUser = value;
    }



    public toJSON() {
        const labPatient = {
            number: this.number,
            type: this.type,
            patientName: this.patientName,
            dob: this.dob,
            patientAge: this.patientAge,
            patientSex: this.patientSex,
            referralDoctor: this.referralDoctor,
            customer: this.customer,
            remarks: this.remarks,
            billNumber: this.billNumber,
            bill: this.bill,
            patientReferenceNumber: this.patientReferenceNumber,
            referralDoctorName: this.referralDoctorName,
            foodStyle: this.foodStyle,
            maritalStatus: this.maritalStatus,
            smoking: this.smoking,
            drinking: this.drinking,
            height: this.height,
            weight: this.weight,
            lmp: this.lmp,
            diagnostics: this.diagnostics,
            pastHistory: this.pastHistory,
            patientType: this.patientType,
            visitNumber: this.visitNumber,
            roomNumber: this.roomNumber,
            wardname: this.wardname,
            bedNumber: this.bedNumber,
            comment: this.comment,
            status: this.status,
            printCount: this.printCount,
            ageType: this.ageType,
            isAuthorized: this.isAuthorized,
            client: this.client,
            authorizedUser: this.authorizedUser
        };
        return Object.assign(labPatient, this.getBaseEntity());
    }




}