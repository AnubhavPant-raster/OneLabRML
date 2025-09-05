import { BaseEntity } from "./base-entity";
import { Bill } from "./bill";
import { Company } from "./company";
import { Users } from "./users";


export class Receipt extends BaseEntity {

    private _bill!: Bill;
    private _patientName!: string;
    private _billNumber!: string;
    private _company!: Company;
    private _number!: string;
    private _hisReceiptNumber!: string;
    private _receiptValue!: number;
    private _hisReceiptDate!: Date;
    private _canceled!: boolean;
    private _cancelReason!: string;
    private _canceledUser!: Users;
    private _cancelTime!: Date;


    // Getters and setters
    public get bill(): Bill {
        return this._bill;
    }
    public set bill(value: Bill) {
        this._bill = value;
    }

    public get patientName(): string {
        return this._patientName;
    }
    public set patientName(value: string) {
        this._patientName = value;
    }

    public get billNumber(): string {
        return this._billNumber;
    }
    public set billNumber(value: string) {
        this._billNumber = value;
    }

    public get company(): Company {
        return this._company;
    }
    public set company(value: Company) {
        this._company = value;
    }

    public get number(): string {
        return this._number;
    }
    public set number(value: string) {
        this._number = value;
    }

    public get hisReceiptNumber(): string {
        return this._hisReceiptNumber;
    }
    public set hisReceiptNumber(value: string) {
        this._hisReceiptNumber = value;
    }

    public get receiptValue(): number {
        return this._receiptValue;
    }
    public set receiptValue(value: number) {
        this._receiptValue = value;
    }

    public get hisReceiptDate(): Date {
        return this._hisReceiptDate;
    }
    public set hisReceiptDate(value: Date) {
        this._hisReceiptDate = value;
    }

    public get canceled(): boolean {
        return this._canceled;
    }
    public set canceled(value: boolean) {
        this._canceled = value;
    }

    public get cancelReason(): string {
        return this._cancelReason;
    }
    public set cancelReason(value: string) {
        this._cancelReason = value;
    }

    public get canceledUser(): Users {
        return this._canceledUser;
    }
    public set canceledUser(value: Users) {
        this._canceledUser = value;
    }

    public get cancelTime(): Date {
        return this._cancelTime;
    }
    public set cancelTime(value: Date) {
        this._cancelTime = value;
    }

    // toJSON method
    public toJSON() {
        const receipt = {
            bill: this.bill,
            patientName: this.patientName,
            billNumber: this.billNumber,
            company: this.company,
            number: this.number,
            hisReceiptNumber: this.hisReceiptNumber,
            receiptValue: this.receiptValue,
            hisReceiptDate: this.hisReceiptDate,
            canceled: this.canceled,
            cancelReason: this.cancelReason,
            canceledUser: this.canceledUser,
            cancelTime: this.cancelTime
        };
        return Object.assign(receipt, this.getBaseEntity());
    }

}