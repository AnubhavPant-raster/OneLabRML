import { BillItem } from "./bill-item";
import { LabTest } from "./labTest";
import { SamplingTestDto } from "./sampling-test-dto";

export class SamplingDto {

    private _billItemList!: BillItem[];
    private _testList!: SamplingTestDto[];

    public get billItemList(): BillItem[] {
        return this._billItemList;
    }
    public set billItemList(value: BillItem[]) {
        this._billItemList = value;
    }


    public get testList(): SamplingTestDto[] {
        return this._testList;
    }
    public set testList(value: SamplingTestDto[]) {
        this._testList = value;
    }



    toJSON() {
        const samplingDto = {
            billItemList: this.billItemList,
            testList: this.testList,

        };
        return Object.assign(samplingDto);
    }

}
