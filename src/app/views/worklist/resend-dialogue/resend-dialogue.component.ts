import { HttpParams } from '@angular/common/http';
import { Component, HostBinding } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { isPresent } from 'src/app/app.component';
import { WorkOrder } from 'src/app/supporting_files/shared/models/workorder';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { WorkOrderFlag, WorkOrderStatus } from 'src/app/supporting_files/shared/util/common-list';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-resend-dialogue',
  templateUrl: './resend-dialogue.component.html',
  styleUrls: ['./resend-dialogue.component.scss']
})
export class ResendDialogueComponent {


  @HostBinding('class.full-height') fullHeight = true;
  private getWorkOrderUrl = lisBaseUrl + 'get-workorder-by-sample';
  private resendWorkOrderUrl = lisBaseUrl + 'resend-workorder';

  public displayedColumns: string[] = ['#', 'createTime', 'sampleNumber', 'hisPackage', 'testName', 'lisTestCode', 'result', 'status', 'flag'];
  public dataSource: WorkOrder[] = [];
  selection: WorkOrder[] = [];

  public formOnSubmit = false;
  sampleNumberControl = new FormControl();

  workOrderStatusList = WorkOrderStatus;
  workOrderFlagList = WorkOrderFlag;

  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<ResendDialogueComponent>,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar) {

  }


  searchWorkOrder() {
    if (isPresent(this.sampleNumberControl.value)) {
      const sampleNumber = this.sampleNumberControl.value;
      this.formOnSubmit = true
      let params: HttpParams = new HttpParams();
      params = params.append('sampleNumber', sampleNumber);
      this.coreApiService.getAll(this.getWorkOrderUrl, (workOrder: WorkOrder[]) => {
        this.dataSource = workOrder;
        this.formOnSubmit = false;
      }, (error) => {
        this.formOnSubmit = false;
      }, params)
    }
  }

  onCheckboxChange(event: MatCheckboxChange, row: WorkOrder) {
    if (event.checked) {
      this.selection.push(row);
    } else {
      this.selection = this.selection.filter(item => item.id !== row.id);
    }
  }

  getStatus(status: number) {
    return this.workOrderStatusList.find(item => item.key === status)?.value ?? '';
  }

  getFlag(status: number) {
    return this.workOrderFlagList.find(item => item.key === status)?.value ?? '';
  }

  isAllSelected(): boolean {
    return this.selection.length === this.dataSource.length && this.dataSource.length > 0;
  }

  isIndeterminate(): boolean {
    return this.selection.length > 0 && this.selection.length < this.dataSource.length;
  }

  toggleSelectAll(event: MatCheckboxChange) {
    if (event.checked) {
      this.selection = [...this.dataSource];
    } else {
      this.selection = [];
    }
  }

  resendResults() {
    this.formOnSubmit = true;
    this.coreApiService.save(this.resendWorkOrderUrl, this.selection, (data: WorkOrder[]) => {
      this.formOnSubmit = false;
      this.dialogRef.close();
    }, (error) => {
      this.formOnSubmit = false;
      showErrorMessage(this.matSnackBar, error);
    })
  }

}
