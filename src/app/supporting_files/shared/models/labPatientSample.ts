import { BaseEntity, User } from "./base-entity";
import { Company } from "./company";
import { LabResampleReason } from "./labResampleReason";
import { LabSampleType } from "./labSampletype";
import { LabPatient } from "./labpatient";



export class LabPatientSample extends BaseEntity {


    private _number!: string;
    private _labPatient!: LabPatient;
    private _labNumber!: string;
    private _patientReferenceNumber!: string;
    private _client!: Company;
    private _specimenCount!: number;
    private _totalTests!: number;
    private _totalResults!: number;
    private _status!: number;
    private _sampleType!: LabSampleType;
    private _confirmTime!: Date;
    private _resampleReason!: string;
    private _labResampleReason!: LabResampleReason;
    private _rejectedUser!: User;
    private _rejectedTime!: Date;




    public get number(): string {
        return this._number;
    }
    public set number(value: string) {
        this._number = value;
    }

    public get labPatient(): LabPatient {
        return this._labPatient;
    }
    public set labPatient(value: LabPatient) {
        this._labPatient = value;
    }

    public get labNumber(): string {
        return this._labNumber;
    }
    public set labNumber(value: string) {
        this._labNumber = value;
    }

    public get patientReferenceNumber(): string {
        return this._patientReferenceNumber;
    }
    public set patientReferenceNumber(value: string) {
        this._patientReferenceNumber = value;
    }

    public get client(): Company {
        return this._client;
    }
    public set customer(value: Company) {
        this._client = value;
    }

    public get specimenCount(): number {
        return this._specimenCount;
    }
    public set specimenCount(value: number) {
        this._specimenCount = value;
    }

    public get totalTests(): number {
        return this._totalTests;
    }
    public set totalTests(value: number) {
        this._totalTests = value;
    }

    public get totalResults(): number {
        return this._totalResults;
    }
    public set totalResults(value: number) {
        this._totalResults = value;
    }

    public get status(): number {
        return this._status;
    }
    public set status(value: number) {
        this._status = value;
    }

    public get sampleType(): LabSampleType {
        return this._sampleType;
    }
    public set sampleType(value: LabSampleType) {
        this._sampleType = value;
    }

    public get confirmTime(): Date {
        return this._confirmTime;
    }
    public set confirmTime(value: Date) {
        this._confirmTime = value;
    }

    public get resampleReason(): string {
        return this._resampleReason;
    }
    public set resampleReason(value: string) {
        this._resampleReason = value;
    }

    public get labResampleReason(): LabResampleReason {
        return this._labResampleReason;
    }
    public set labResampleReason(value: LabResampleReason) {
        this._labResampleReason = value;
    }

    public get rejectedUser(): User {
        return this._rejectedUser;
    }
    public set rejectedUser(value: User) {
        this._rejectedUser = value;
    }

    public get rejectedTime(): Date {
        return this._rejectedTime;
    }
    public set rejectedTime(value: Date) {
        this._rejectedTime = value;
    }



    // toJSON method
    public toJSON() {
        const labPatientSample = {
            number: this.number,
            labPatient: this.labPatient,
            labNumber: this.labNumber,
            patientReferenceNumber: this.patientReferenceNumber,
            client: this.client,
            specimenCount: this.specimenCount,
            totalTests: this.totalTests,
            totalResults: this.totalResults,
            status: this.status,
            sampleType: this.sampleType,
            confirmTime: this.confirmTime,
            resampleReason: this.resampleReason,
            labResampleReason: this.labResampleReason,
            rejectedUser: this.rejectedUser,
            rejectedTime: this.rejectedTime,
        };
        return Object.assign(labPatientSample, this.getBaseEntity());
    }


}