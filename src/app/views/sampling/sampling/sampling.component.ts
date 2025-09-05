import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Bill } from 'src/app/supporting_files/shared/models/bill';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { HttpParams } from '@angular/common/http';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';
import { SamplingDto } from 'src/app/supporting_files/shared/models/samplingDto';
import { BillItem } from 'src/app/supporting_files/shared/models/bill-item';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { Location } from '@angular/common';
import { SamplingTestDto } from 'src/app/supporting_files/shared/models/sampling-test-dto';

@Component({
  selector: 'app-sampling',
  templateUrl: './sampling.component.html',
  styleUrls: ['./sampling.component.scss']
})
export class SamplingComponent implements OnInit {

  materialColumn: string[] = ['#', 'billedItems'];
  testColumn: string[] = ['#', 'department', 'code', 'sampleType', 'test', 'stat'];

  public billItemList = new MatTableDataSource<BillItem>;
  public testList = new MatTableDataSource<SamplingTestDto>;
  public loading: boolean = false;
  public bill!: Bill;

  public getBillAndTestUrl = lisBaseUrl + 'get-billitem-and-test';
  public saveSampling = lisBaseUrl + 'save-sampling';

  public containerImages: any[] = [];


  constructor(
    public router: Router,
    public dialog: MatDialog,
    public location: Location,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar) {
    const test = this.router.getCurrentNavigation()?.extras?.state?.['bill'];
    if (test) {
      this.bill = Object.assign({}, test);
    } else {
      this.location.back();
    }
  }

  ngOnInit(): void {
    this.loadBillAndTest();
  }

  public save() {
    const samplingDto = new SamplingDto();
    samplingDto.testList = this.testList.data;
    samplingDto.billItemList = this.billItemList.data;
    this.coreApiService.save(this.saveSampling, samplingDto, (samplingDto: SamplingDto) => {
      this.location.back();
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    });
  }


  private loadBillAndTest() {
    this.loading = true;
    let params: HttpParams = new HttpParams();
    params = params.append('billId', this.bill.id)
    this.coreApiService.getOne(this.getBillAndTestUrl, (samplingDto: SamplingDto) => {
      this.billItemList.data = samplingDto.billItemList;
      this.testList.data = samplingDto.testList;
      this.loadContainerImage(samplingDto.testList);
      this.loading = false;
    }, (error) => {
      this.loading = false;
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }


  public loadContainerImage(testList: SamplingTestDto[]) {
    const seenContainerIds = new Set<number>();

    this.containerImages = testList
      .filter(test => {
        const containerId = test.container?.id;
        const hasImage = !!test.container?.containerImage;
        if (containerId && hasImage && !seenContainerIds.has(containerId)) {
          seenContainerIds.add(containerId);
          return true;
        }
        return false;
      })
      .map(test => ({
        image: `data:image/png;base64,${test.container.containerImage}`,
        name: test.container.name
      }));
  }



  isAllSelected(): boolean {
    return this.testList.data.length > 0 && this.testList.data.every(row => row.selected);
  }


  isIndeterminate(): boolean {
    const selectedCount = this.testList.data.filter(row => row.selected).length;
    return selectedCount > 0 && selectedCount < this.testList.data.length;
  }


  toggleSelectAll(event: MatCheckboxChange) {
    const checked = event.checked;
    this.testList.data.forEach(row => {
      row.selected = checked;
    });
  }





}
