import { FocusKeyManager } from '@angular/cdk/a11y';
import { ChangeDetectorRef, Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FocusDirective } from 'src/app/supporting_files/shared/directives/focus-directive.directive';
import { SampleItemDto } from 'src/app/supporting_files/shared/models/sampleItem-dto';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-test-list-dialog',
  templateUrl: './test-list-dialog.component.html',
  styleUrls: ['./test-list-dialog.component.scss']
})
export class TestListDialogComponent implements OnInit {

  public resultListFormGroup!: FormGroup;
  possibleResultList: string[] = [];
  public result!: SampleItemDto;
  private sampleItemUpdateUrl = lisBaseUrl + 'resultUpdate';
  public keyManager!: FocusKeyManager<FocusDirective>;


  constructor(private formBuilder: FormBuilder, public dialogRef: MatDialogRef<TestListDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialog: MatDialog,
    private coreApiService: HttpCoreApiService,
    private changeDetectorRef: ChangeDetectorRef,
    public matSnackBar: MatSnackBar,
    public renderer2: Renderer2) {
    this.createFormGroup();
    if (data) {
      this.result = this.data.object;
      this.possibleResultList = this.result.options;
      this.ResultListValue.setValue([this.result.result]);
    }
  }

  ngOnInit(): void {

  }

  public setResultListDetails() {
    const resultValue = this.ResultListValue.value;
    const resultString = Array.isArray(resultValue) && resultValue.length ? resultValue[0] : resultValue;
    this.result.result = resultString;
  }

  public createFormGroup() {
    this.resultListFormGroup = this.formBuilder.group({
      result: ['', Validators.required]
    });
  }

  public Update() {
    if (this.resultListFormGroup.valid) {
      this.setResultListDetails();
      this.coreApiService.update(this.sampleItemUpdateUrl, this.result, (updatedSampleItemDto: SampleItemDto) => {
        this.dialogRef.close(updatedSampleItemDto);
      }, (error) => {
        showErrorMessage(this.matSnackBar, error);
      });
    } else {
      this.focusInvalidField();
    }
  }


  /**
  * @description - Method to focus invalid field.
  */
  private focusInvalidField() {
    const index = Object.keys(this.resultListFormGroup.controls).findIndex(key => this.resultListFormGroup.get(key)?.invalid);
    if (index !== -1) {
      this.keyManager.setActiveItem(index);
    }
  }



  public get ResultListValue(): AbstractControl {
    return this.resultListFormGroup.get('result') as AbstractControl;
  }

}


