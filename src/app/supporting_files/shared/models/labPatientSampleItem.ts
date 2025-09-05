import { BaseEntity, User } from "./base-entity";
import { LabContainerType } from "./labContainer";
import { LabDepartment } from "./labDepartment";
import { LabEquipment } from "./labEquipment";
import { LabMethodology } from "./labMethodology";
import { LabSampleType } from "./labSampletype";
import { LabTest } from "./labTest";
import { LabTestMethodology } from "./labTestMethodology";
import { LabPatient } from "./labpatient";


export class LabPatientSampleItem extends BaseEntity {

    private _labNumber!: string;
    private _patient!: LabPatient;
    private _labPatientSample!: any;
    private _labSampleNumber!: string;
    private _department!: LabDepartment;
    private _labTest!: LabTest;
    private _SampleType!: LabSampleType;
    private _container!: LabContainerType;
    private _methodology!: LabMethodology;
    private _testMethodology!: LabTestMethodology;
    private _rawResult!: string;
    private _formattedResult!: string;
    private _verifiedUser!: User;
    private _verifiedtime!: Date;
    private _resultIndicator!: number;
    private _status!: number;
    private _comment!: string;
    private _packageName!: string;
    private _labEquipment!: LabEquipment;
    private _unitDescription!: string;
    private _code!: string;
    private _resultMode!: number;
    private _referenceRangeDescription!: string;
    private _stat!: boolean;
    private _scheduled!: boolean;
    private _scheduledTime!: Date;
    private _sampleReceivedTime!: Date;
    private _sampleFeedTime!: Date;
    private _sampleResultTime!: Date;
    private _sampleConfirmTime!: Date;
    private _samplePrintTime!: Date;
    private _sampleDeliveredTime!: Date;
    private _sampleCollectiontime!: Date;
    private _billItemId!: number;
    private _remarks!: string;



    public get remarks(): string {
        return this._remarks;
    }
    public set remarks(value: string) {
        this._remarks = value;
    }

    public get samplePrintTime(): Date {
        return this._samplePrintTime;
    }
    public set samplePrintTime(value: Date) {
        this._samplePrintTime = value;
    }


    public get labEquipment(): LabEquipment {
        return this._labEquipment;
    }
    public set labEquipment(value: LabEquipment) {
        this._labEquipment = value;
    }

    public get labNumber(): string {
        return this._labNumber;
    }
    public set labNumber(value: string) {
        this._labNumber = value;
    }

    public get patient(): any {
        return this._patient;
    }
    public set patient(value: any) {
        this._patient = value;
    }

    public get labSampleNumber(): string {
        return this._labSampleNumber;
    }
    public set labSampleNumber(value: string) {
        this._labSampleNumber = value;
    }

    public get labPatientSample(): any {
        return this._labPatientSample;
    }
    public set labPatientSample(value: any) {
        this._labPatientSample = value;
    }

    public get billItemId(): number {
        return this._billItemId;
    }
    public set billItemId(value: number) {
        this._billItemId = value;
    }

    public get department(): LabDepartment {
        return this._department;
    }
    public set department(value: LabDepartment) {
        this._department = value;
    }

    public get labTest(): LabTest {
        return this._labTest;
    }
    public set labTest(value: LabTest) {
        this._labTest = value;
    }

    public get SampleType(): LabSampleType {
        return this._SampleType;
    }
    public set SampleType(value: LabSampleType) {
        this._SampleType = value;
    }

    public get container(): LabContainerType {
        return this._container;
    }
    public set container(value: LabContainerType) {
        this._container = value;
    }

    public get methodology(): LabMethodology {
        return this._methodology;
    }
    public set methodology(value: LabMethodology) {
        this._methodology = value;
    }

    public get testMethodology(): LabTestMethodology {
        return this._testMethodology;
    }
    public set testMethodology(value: LabTestMethodology) {
        this._testMethodology = value;
    }

    public get status(): number {
        return this._status;
    }
    public set status(value: number) {
        this._status = value;
    }

    public get rawResult(): string {
        return this._rawResult;
    }
    public set rawResult(value: string) {
        this._rawResult = value;
    }

    public get formattedResult(): string {
        return this._formattedResult;
    }
    public set formattedResult(value: string) {
        this._formattedResult = value;
    }

    public get unitDescription(): string {
        return this._unitDescription;
    }
    public set unitDescription(value: string) {
        this._unitDescription = value;
    }

    public get verifiedUser(): User {
        return this._verifiedUser;
    }
    public set verifiedUser(value: User) {
        this._verifiedUser = value;
    }

    public get verifiedtime(): Date {
        return this._verifiedtime;
    }
    public set verifiedtime(value: Date) {
        this._verifiedtime = value;
    }

    public get stat(): boolean {
        return this._stat;
    }
    public set stat(value: boolean) {
        this._stat = value;
    }

    public get code(): string {
        return this._code;
    }
    public set code(value: string) {
        this._code = value;
    }

    public get resultIndicator(): number {
        return this._resultIndicator;
    }
    public set resultIndicator(value: number) {
        this._resultIndicator = value;
    }

    public get resultMode(): number {
        return this._resultMode;
    }
    public set resultMode(value: number) {
        this._resultMode = value;
    }

    public get referenceRangeDescription(): string {
        return this._referenceRangeDescription;
    }
    public set referenceRangeDescription(value: string) {
        this._referenceRangeDescription = value;
    }

    public get sampleCollectiontime(): Date {
        return this._sampleCollectiontime;
    }
    public set sampleCollectiontime(value: Date) {
        this._sampleCollectiontime = value;
    }

    public get sampleReceivedTime(): Date {
        return this._sampleReceivedTime;
    }
    public set sampleReceivedTime(value: Date) {
        this._sampleReceivedTime = value;
    }

    public get sampleFeedTime(): Date {
        return this._sampleFeedTime;
    }
    public set sampleFeedTime(value: Date) {
        this._sampleFeedTime = value;
    }

    public get sampleResultTime(): Date {
        return this._sampleResultTime;
    }
    public set sampleResultTime(value: Date) {
        this._sampleResultTime = value;
    }

    public get sampleConfirmTime(): Date {
        return this._sampleConfirmTime;
    }
    public set sampleConfirmTime(value: Date) {
        this._sampleConfirmTime = value;
    }

    public get sampleDeliveredTime(): Date {
        return this._sampleDeliveredTime;
    }
    public set sampleDeliveredTime(value: Date) {
        this._sampleDeliveredTime = value;
    }

    public get packageName(): string {
        return this._packageName;
    }
    public set packageName(value: string) {
        this._packageName = value;
    }

    public get scheduled(): boolean {
        return this._scheduled;
    }
    public set scheduled(value: boolean) {
        this._scheduled = value;
    }

    public get scheduledTime(): Date {
        return this._scheduledTime;
    }
    public set scheduledTime(value: Date) {
        this._scheduledTime = value;
    }

    public get comment(): string {
        return this._comment;
    }
    public set comment(value: string) {
        this._comment = value;
    }


    public toJSON() {
        const labPatientSampleItem = {
            labNumber: this.labNumber,
            patient: this.patient,
            labPatientSample: this.labPatientSample,
            labSampleNumber: this.labSampleNumber,
            department: this.department,
            labTest: this.labTest,
            SampleType: this.SampleType,
            container: this.container,
            methodology: this.methodology,
            testMethodology: this.testMethodology,
            rawResult: this.rawResult,
            formattedResult: this.formattedResult,
            verifiedUser: this.verifiedUser,
            verifiedtime: this.verifiedtime,
            resultIndicator: this.resultIndicator,
            status: this.status,
            comment: this.comment,
            packageName: this.packageName,
            labEquipment: this.labEquipment,
            unitDescription: this.unitDescription,
            code: this.code,
            resultMode: this.resultMode,
            referenceRangeDescription: this.referenceRangeDescription,
            stat: this.stat,
            scheduled: this.scheduled,
            scheduledTime: this.scheduledTime,
            sampleReceivedTime: this.sampleReceivedTime,
            sampleFeedTime: this.sampleFeedTime,
            sampleResultTime: this.sampleResultTime,
            sampleConfirmTime: this.sampleConfirmTime,
            samplePrintTime: this.samplePrintTime,
            sampleDeliveredTime: this.sampleDeliveredTime,
            sampleCollectiontime: this.sampleCollectiontime,
            billItemId: this.billItemId,
            remarks: this.remarks
        };

        return Object.assign(labPatientSampleItem, this.getBaseEntity());
    }
}