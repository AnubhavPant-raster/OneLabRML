import { HttpParams } from '@angular/common/http';
import { ChangeDetectorRef, Component, HostBinding, Inject, OnInit, Renderer2 } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LabPatient } from 'src/app/supporting_files/shared/models/labpatient';
import { SampleItemDto } from 'src/app/supporting_files/shared/models/sampleItem-dto';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';
import { AbstractMastersDirective } from 'src/app/views/masters/base/abstract-masters.directive';

@Component({
  selector: 'app-confirm-results',
  templateUrl: './confirm-results.component.html',
  styleUrls: ['./confirm-results.component.scss']
})
export class ConfirmResultsComponent extends AbstractMastersDirective implements OnInit {

  @HostBinding('class.full-height') fullHeight = true;
  private resultReadyRecordurl = lisBaseUrl + 'get-resultReady';
  private resultConfirmUpdateUrl = lisBaseUrl + 'confirmLabSampleItem';

  public displayedColumns: string[] = ['#', 'testname', 'resultvalue', 'referencerange', 'unit'];
  public dataSource: any = [];
  public labPatient = new LabPatient();
  selection: SampleItemDto[] = [];

  public formOnSubmit = false;

  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<ConfirmResultsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    super(coreApiService, paginationService, matSnackBar, dialog);
    if (data) {
      this.labPatient = this.data.object;
      console.log(this.labPatient);
    }

  }

  private loadResultReadyRecords() {
    let params: HttpParams = new HttpParams();
    params = params.append('labNumber', this.labPatient.number)
    this.coreApiService.getAll(this.resultReadyRecordurl, (labPatientSample: any) => {
      if (this.isPresentAndHasValue(labPatientSample)) {
        this.dataSource = labPatientSample;
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  onCheckboxChange(event: MatCheckboxChange, row: SampleItemDto) {
    if (event.checked) {
      this.selection.push(row);
    } else {
      this.selection = this.selection.filter(item => item.id !== row.id);
    }
  }

  updateConfirmResults() {
    if (this.selection.length > 0) {
      this.formOnSubmit = true;
      this.selection.forEach((data) => updateUserDetailsWithoutDate(data));
      this.coreApiService.update(this.resultConfirmUpdateUrl, this.selection, (updatedSampleItem: SampleItemDto[]) => {
        this.showMessages(this.matSnackBar, 'Results Confirmed Successfully...');
        this.dialogRef.close(updatedSampleItem);
        this.formOnSubmit = false;
      }, (error) => {
        showErrorMessage(this.matSnackBar, error);
        this.formOnSubmit = false;
      });
    }
  }


  ngOnInit(): void {
    this.loadResultReadyRecords();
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

}
