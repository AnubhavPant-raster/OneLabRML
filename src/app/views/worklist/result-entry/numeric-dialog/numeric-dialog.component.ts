import { ChangeDetectorRef, Component, Inject, Renderer2 } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SampleItemDto } from 'src/app/supporting_files/shared/models/sampleItem-dto';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-numeric-dialog',
  templateUrl: './numeric-dialog.component.html',
  styleUrls: ['./numeric-dialog.component.scss']
})
export class NumericDialogComponent {

  public numericResultForm!: FormGroup;
  public result!: SampleItemDto;
  public formOnSubmit = false;

  private sampleItemUpdateUrl = lisBaseUrl + 'resultUpdate';

  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<NumericDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private paginationService: PaginationService,
    public router: Router,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    this.createFormGroup();
    if (data) {
      this.result = this.data.object;
      this.numericResultForm.patchValue(this.result);
    }
  }


  public createFormGroup() {
    this.numericResultForm = this.formBuilder.group({
      referenceRange: [{ value: '', disabled: true }],
      comment: [''],
      result: ['']
    });
  }

  public setNumericResultDetails() {
    Object.entries(this.numericResultForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof SampleItemDto;
      this.result[unknownKey] = value as never;
    });
    this.formOnSubmit = true;

  }


  onSubmit() {
    this.setNumericResultDetails()
    this.update();
  }


  public update() {
    this.coreApiService.update(this.sampleItemUpdateUrl, this.result, (updatedSampleItemDto: SampleItemDto) => {
      this.formOnSubmit = false;
      this.dialogRef.close(updatedSampleItemDto);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
      this.formOnSubmit = false;
    });
  }

}
