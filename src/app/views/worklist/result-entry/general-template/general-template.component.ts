import { Component, Inject, OnInit, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HttpClient, HttpParams } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage, updateUserDetailsWithoutDate, isPresent } from 'src/app/supporting_files/shared/util/raster-utils';
import { SampleItemDto } from 'src/app/supporting_files/shared/models/sampleItem-dto';
import { LabPatient } from 'src/app/supporting_files/shared/models/labpatient';
import { MyErrorStateMatcher } from 'src/app/views/masters/base/error-state-matcher';

@Component({
  selector: 'app-general-template',
  templateUrl: './general-template.component.html',
  styleUrls: ['./general-template.component.scss']
})
export class GeneralTemplateComponent {
  
  labReportForm!: FormGroup;
  loading = false;
  formOnSubmit = false;
  matcher = new MyErrorStateMatcher();

  sampleItem!: SampleItemDto;
  labPatient!: LabPatient;

  private readonly getCytologyReportUrl = lisBaseUrl + 'cytology/get-cytologyReport';
  private readonly saveCytologyReportUrl = lisBaseUrl + 'cytology/save-cytologyReport';

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<GeneralTemplateComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private api: HttpCoreApiService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef,
    private http:HttpClient
  ) {
    
    this.sampleItem = data?.object ?? { testName: '', sampleNumber: '' };
    this.labPatient = data?.patient ?? { patientName: '' };
  }

  ngOnInit(): void {
    this.createForm();
    
    setTimeout(() => this.loadExistingReport(), 0);
  }

  private createForm(): void {
    this.labReportForm = this.fb.group({
      testName: ['', Validators.required],
      methodology: [''],
      clinicalDetail: [''],
      grossFindings: [''],
      cytologyReport: [''],
      comment: ['']
    });
  }

  private loadExistingReport(): void {
    this.loading = true;

    const params = new HttpParams().set('labSampleId', this.sampleItem.id);
    this.api.getOne(
      this.getCytologyReportUrl,
      (report: any) => {
        if (isPresent(report)) {
          this.labReportForm.patchValue(report, { emitEvent: false });
        }
        this.loading = false;
        
        this.cdr.detectChanges();
      },
      (error) => {
        this.loading = false;
        showErrorMessage(this.snackBar, error);
        this.cdr.detectChanges();
      },
      params
    );
  }

  onSubmit(): void {
    // if (this.labReportForm.invalid) {
    //   showErrorMessage(this.snackBar, 'Please fill required fields.');
    //   return;
    // }

    // this.formOnSubmit = true;

    // const payload = {
    //   ...this.labReportForm.value,
    //   sampleItemId: this.sampleItem.id
    // };

    // this.api.save(
    //   this.saveCytologyReportUrl,
    //   updateUserDetailsWithoutDate(payload),
    //   (response: any) => {
    //     this.formOnSubmit = false;
    //     this.dialogRef.close(response);
    //   },
    //   (error) => {
    //     this.formOnSubmit = false;
    //     showErrorMessage(this.snackBar, error);
    //   }
    // );

    if (this.labReportForm.valid) {
      console.log('Form Data:', this.labReportForm.value);
      this.http.post(this.saveCytologyReportUrl, this.labReportForm.value).subscribe({
        next: (res) => console.log('Backend Response:', res),
        error: (err) => console.error('Error:', err)
      });
    }
  }
}





