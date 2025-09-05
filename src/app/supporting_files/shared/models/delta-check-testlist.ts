import { DeltaCheckFilterDto } from "./delta-check-filter-dto";

export class DeltaTestList {

    private _departmentName!: string;
    private _testList!: DeltaCheckFilterDto[];

    // Getter and Setter for departmentName
    public get departmentName(): string {
        return this._departmentName;
    }

    public set departmentName(value: string) {
        this._departmentName = value;
    }

    // Getter and Setter for testList
    public get testList(): DeltaCheckFilterDto[] {
        return this._testList;
    }

    public set testList(value: DeltaCheckFilterDto[]) {
        this._testList = value;
    }

    // Method to convert the object to JSON
    public toJson(): string {
        return JSON.stringify({
            departmentName: this._departmentName,
            testList: this._testList
        });
    }
}