import { HttpParams } from '@angular/common/http';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSelectChange } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { isPresentAndHasValue } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';
import { LabTestMethodology } from 'src/app/supporting_files/shared/models/labTestMethodology';
import { SampleItemDto } from 'src/app/supporting_files/shared/models/sampleItem-dto';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { ResultTypesList } from 'src/app/supporting_files/shared/util/common-list';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-change-methodology-dialog',
  templateUrl: './change-methodology-dialog.component.html',
  styleUrls: ['./change-methodology-dialog.component.scss']
})
export class ChangeMethodologyDialogComponent implements OnInit {
  public testMethodologyList: LabTestMethodology[] = [];
  public sampleItemDto = new SampleItemDto();

  public changeMethodologytForm!: FormGroup;
  public selectedValue!: LabTestMethodology;
  public resultTypeList = ResultTypesList;
  public formOnSubmit = false;

  private getTestMethodologyUrl = lisBaseUrl + 'get-testmethodologybytestid';
  private updateLabTestMethodologyUrl = lisBaseUrl + 'updatelabsampleitemmethodology';


  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<ChangeMethodologyDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    public matSnackBar: MatSnackBar) {
    this.createFormGroup();
    if (data) {
      this.sampleItemDto = data.object;
    }
  }

  ngOnInit(): void {
    this.loadLabTestMethodology();
  }

  public createFormGroup() {
    this.changeMethodologytForm = this.formBuilder.group({
      methodology: ['', Validators.required]
    });
  }

  public loadLabTestMethodology() {
    let params: HttpParams = new HttpParams();
    params = params.append('labTestId', this.sampleItemDto.labTestId);
    this.coreApiService.getAll(this.getTestMethodologyUrl, (labTestMethodology: LabTestMethodology[]) => {
      if (isPresentAndHasValue(labTestMethodology)) {
        this.testMethodologyList = labTestMethodology;
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  public changeValues(event: MatSelectChange) {
    this.selectedValue = event.value;
  }

  public getResultType(value: number) {
    return this.resultTypeList[value].value;
  }

  updateMethodology() {
    if (this.changeMethodologytForm.valid) {
      this.formOnSubmit = true;
      let params: HttpParams = new HttpParams();
      params = params.append('labMethodologyId', this.selectedValue.methodology.id);
      params = params.append('labPatientSampleItemId', this.sampleItemDto.id);
      this.coreApiService.update(this.updateLabTestMethodologyUrl, this.sampleItemDto, (updatedSampleItemDto: SampleItemDto) => {
        this.formOnSubmit = false;
        this.dialogRef.close(updatedSampleItemDto);
      }, (error) => {
        showErrorMessage(this.matSnackBar, error);
        this.formOnSubmit = false;
      }, params);
    }
  }


}
