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

//   private loadExistingReport(): void {
//     if (!this.sampleItem || !this.sampleItem.id) {
//       console.warn('Skipping cytology report load — sampleItem.id is undefined');
//       return;
//     }

//     this.loading = true;
//     const params = new HttpParams().set('labSampleId', this.sampleItem.id.toString());

//     this.api.getOne(
//       this.getCytologyReportUrl,
//       (report: any) => {
//         if (isPresent(report)) {
//           this.labReportForm.patchValue(report, { emitEvent: false });
//         }
//         this.loading = false;
//         this.cdr.detectChanges();
//       },
//       (error) => {
//         this.loading = false;
//         showErrorMessage(this.snackBar, error);
//         this.cdr.detectChanges();
//       },
//       params
//     );
// }

  private loadExistingReport(): void {
    this.loading = true;

    const params = new HttpParams().set('sampleItemId', this.sampleItem.id);

    this.api.getOne(
      this.getCytologyReportUrl,
      (report: any) => {
        this.loading = false;
        if (isPresent(report) && report.result) {
          
          const parsedResult: any = {};
          report.result.split(';').forEach((pair: string) => {
            const [key, value] = pair.split(':').map(s => s.trim());
            if (key && value !== undefined) {
              parsedResult[key] = value;
            }
          });

          
          this.labReportForm.patchValue(parsedResult, { emitEvent: false });
        }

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



//   onSubmit(): void {
//   if (this.labReportForm.valid) {
//     // Combine all form fields into a single string or JSON
//     const formValues = this.labReportForm.value;

//     // Option 1 — Save as JSON string
//     const resultString = JSON.stringify(formValues);

//     // Option 2 (optional) — Save as plain readable text
//     // const resultString = Object.entries(formValues)
//     //   .map(([key, value]) => `${key}: ${value}`)
//     //   .join('\n');

//     const payload = {
//       sampleItemId: this.sampleItem?.id || 0,
//       modifiedUser: 1, // you can replace with logged-in user ID
//       result: resultString
//     };

//     console.log('Payload Sent to Backend:', payload);

//     this.http.post(this.saveCytologyReportUrl, payload).subscribe({
//       next: (res) => {
//         console.log('Backend Response:', res);
//         alert('Cytology Report saved successfully!');
//         this.dialogRef.close();
//       },
//       error: (err) => {
//         console.error('Error:', err);
//         alert('Error saving Cytology Report');
//       }
//     });
//   }
// }
  onSubmit(): void {
    if (this.labReportForm.valid) {
      const formValues = this.labReportForm.value;

      const resultString = Object.entries(this.labReportForm.value)
      .map(([key, value]) => `${key}: ${value}`)
      .join('; ');


      const payload = {
        sampleItemId: this.sampleItem?.id || 0,
        modifiedUser: Number(this.api.getUserId()) || 1,
        result: resultString
      };

      this.formOnSubmit = true;

      this.api.save(
        this.saveCytologyReportUrl,
        payload,
        (response: any) => {
          this.formOnSubmit = false;
          this.snackBar.open('Cytology Report saved successfully!', '', { duration: 2000 });
          console.log('Backend Response:', response);
          this.dialogRef.close(response);
        },
        (error) => {
          this.formOnSubmit = false;
          showErrorMessage(this.snackBar, error);
        }
      );
    }
  }

}





