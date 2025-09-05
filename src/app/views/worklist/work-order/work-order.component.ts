import { AfterViewInit, Component, HostBinding, OnDestroy, OnInit } from '@angular/core';
import { AbstractMastersDirective } from '../../masters/base/abstract-masters.directive';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { FilterDataService } from 'src/app/supporting_files/shared/services/filter-data-share.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { WorkOrderFlag, WorkOrderStatus } from 'src/app/supporting_files/shared/util/common-list';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder } from '@angular/forms';
import { ResendDialogueComponent } from '../resend-dialogue/resend-dialogue.component';

@Component({
  selector: 'app-work-order',
  templateUrl: './work-order.component.html',
  styleUrls: ['./work-order.component.scss']
})
export class WorkOrderComponent extends AbstractMastersDirective implements AfterViewInit, OnInit, OnDestroy {
  @HostBinding('class.full-height') fullHeight = true;
  public displayedColumns: string[] = ['id', 'createTime', 'sampleNumber', 'hisPackage', 'testName', 'lisTestCode', 'result', 'status', 'flag'];
  public onChangeFilterApply = true;
  private workOrderUrl = lisBaseUrl + 'get-workorders-by';
  public defaultSortColumn = 'order';


  workOrderStatusList = WorkOrderStatus;
  workOrderFlagList = WorkOrderFlag;

  constructor(private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar,
    public dialog: MatDialog,
    public formBuilder: FormBuilder,
    private paginationService: PaginationService,
    private translateService: TranslateService,
    private filterDataService: FilterDataService) {
    super(coreApiService, paginationService, matSnackBar, dialog, formBuilder);

  }

  ngOnInit(): void {
    this.filterUtil.setTodayDateAsInitialDate();
    this.filterUtil.historyFilterFormGroup.get('searchBy')?.setValue('sampleNumber');

  }

  ngAfterViewInit() {
    super.ngAfterViewInit();
    this.initPaginator();
  }


  /**
* @description - Invoking stock receipt accepted stock transfers.
*/
  private initPaginator() {
    this.constructPaginationUrl(this.workOrderUrl, this.onChangeFilterApply);
    this.getPageableContent();
  }


  getStatus(status: number) {
    return this.workOrderStatusList.find(item => item.key === status)?.value ?? '';
  }

  getFlag(status: number) {
    return this.workOrderFlagList.find(item => item.key === status)?.value ?? '';
  }


  openResendDialogue() {

    const dialogRef = this.dialog.open(ResendDialogueComponent, {
      width: '70%',
      height: '70%',
      disableClose: false,
      autoFocus: false
    });
    dialogRef.afterClosed().subscribe(maptest => {
      this.resetPage();
    })

  }

  /**
  * @description - Reset to default filters.
  */
  public resetToDefaultFilters() {
    this.filterUtil.historyFilterFormGroup.reset();
    this.filterUtil.setTodayDateAsInitialDate();
  }

}
