
export class DeltaCheckFilterDto {

    private _labTestId!: string;
    private _labTestName!: string;
    private _departmentName!: string;
    private _selected: boolean = false;


    // Getter and Setter for labTestId
    public get labTestId(): string {
        return this._labTestId;
    }

    public set labTestId(value: string) {
        this._labTestId = value;
    }

    // Getter and Setter for labTestName
    public get labTestName(): string {
        return this._labTestName;
    }

    public set labTestName(value: string) {
        this._labTestName = value;
    }

    // Getter and Setter for departmentName
    public get departmentName(): string {
        return this._departmentName;
    }

    public set departmentName(value: string) {
        this._departmentName = value;
    }

    // Getter and Setter for selected
    public get selected(): boolean {
        return this._selected;
    }

    public set selected(value: boolean) {
        this._selected = value;
    }

    // Method to convert the object to JSON
    public toJson(): string {
        return JSON.stringify({
            labTestId: this._labTestId,
            labTestName: this._labTestName,
            departmentName: this._departmentName,
            selected: this._selected
        });
    }

}