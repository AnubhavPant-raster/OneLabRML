import { HttpParams } from '@angular/common/http';
import { ChangeDetectorRef, Component, Inject, OnInit, Renderer2, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { Observable, of } from 'rxjs';
import { isPresent } from 'src/app/supporting_files/shared/components/breadcrumb/breadcrumb.component';
import { LabPathologyReport } from 'src/app/supporting_files/shared/models/labPathologyReport';
import { LabPatient } from 'src/app/supporting_files/shared/models/labpatient';
import { SampleItemDto } from 'src/app/supporting_files/shared/models/sampleItem-dto';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage, updateUserDetailsWithoutDate } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-result-editor',
  templateUrl: './result-editor.component.html',
  styleUrls: ['./result-editor.component.scss'],
  encapsulation: ViewEncapsulation.None
})


export class ResultEditorComponent implements OnInit {

  public pathologyResultForm!: FormGroup;
  public sampleItem!: SampleItemDto;
  public labPatient!: LabPatient;
  public labPathologyReport = new LabPathologyReport();
  public formOnSubmit = false;
  private savePathologyReportUrl = lisBaseUrl + 'add-histopathologyReport';
  private getHistopathologyReportUrl = lisBaseUrl + 'get-histopathologyReport';

  constructor(private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<ResultEditorComponent>,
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
      this.sampleItem = this.data.object;
      this.labPatient = this.data.patient;
    }
  }

  ngOnInit(): void {
    this.getHistopathologyReportDetails();
  }

  public createFormGroup() {
    this.pathologyResultForm = this.formBuilder.group({
      observationResult: [''],
    });
  }

  public getHistopathologyReportDetails() {

    let params: HttpParams = new HttpParams();
    params = params.append('labSampleId', this.sampleItem.id);
    this.coreApiService.getOne(this.getHistopathologyReportUrl, (labPathologyReport: LabPathologyReport) => {
      if (isPresent(labPathologyReport)) {
        this.labPathologyReport = labPathologyReport;
        this.pathologyResultForm.patchValue(this.labPathologyReport);
      }
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params
    )
  }

  onSubmit() {
    console.log(this.pathologyResultForm.get('observationResult')?.value);
    this.setMicrobiologyReportDetails();
    this.update();
  }


  public update() {
    this.coreApiService.save(this.savePathologyReportUrl, updateUserDetailsWithoutDate(this.labPathologyReport), (labPathologyReport: LabPathologyReport) => {
      this.formOnSubmit = false;
      this.sampleItem.result = '---'
      this.dialogRef.close(this.sampleItem);
    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
      this.formOnSubmit = false;
    });
  }

  setMicrobiologyReportDetails() {
    Object.entries(this.pathologyResultForm.value).forEach(([key, value]) => {
      const unknownKey = key as keyof LabPathologyReport;
      this.labPathologyReport[unknownKey] = value as never;
    });
    this.labPathologyReport.sampleItem = this.sampleItem.id
    this.formOnSubmit = true;
  }

  handlePaste(event: ClipboardEvent) {
    const items = event.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.indexOf("image") !== -1) {
        const file = item.getAsFile();
        if (file) {
          const reader = new FileReader();
          reader.onload = (e: any) => {
            const base64Image = e.target.result;
            
            const currentValue = this.pathologyResultForm.get('observationResult')?.value || '';
            const newValue = currentValue + `<img src="${base64Image}" alt="pasted-image"/>`;
            this.pathologyResultForm.patchValue({ observationResult: newValue });
          };
          reader.readAsDataURL(file);
        }
      }
    }
  }


  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '100%',
    minHeight: 'calc(100vh - 250px)',
    maxHeight: 'calc(100vh - 250px)',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Start writing your report here...',
    defaultParagraphSeparator: '',
    defaultFontName: 'Arial',
    defaultFontSize: '2',
    fonts: [
      { class: 'arial', name: 'Arial' },
      // { class: 'times-new-roman', name: 'Times New Roman' },
      // { class: 'calibri', name: 'Calibri' },
      // { class: 'comic-sans-ms', name: 'Comic Sans MS' },
      // { class: 'georgia', name: 'Georgia' },
      // { class: 'verdana', name: 'Verdana' },
      // { class: 'roboto', name: 'Roboto' },
    ],
    customClasses: [
      {
        name: 'Highlight',
        class: 'highlight',
      },
      {
        name: 'Red Text',
        class: 'red-text',
      },
      {
        name: 'Title Text',
        class: 'title-text',
        tag: 'h1',
      },
      {
        name: 'Subtitle',
        class: 'subtitle',
        tag: 'h2',
      },
      {
        name: 'Important',
        class: 'important-text',
      },
      {
        name: 'defaultTextColor',
        class: 'default-text-color',
        tag: 'span',
      }
    ],
    uploadUrl: 'v1/image',
    upload: (file: File): Observable<any> => {
      const formData = new FormData();
      formData.append('file', file);
      // return http.post<HttpEvent<any>>('v1/image', formData, {
      //   reportProgress: true,
      //   observe: 'events',
      // });
      return of([]);
    },
    uploadWithCredentials: false,
    sanitize: true,
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
      ['insertImage','insertVideo'],
      ['subscript', 'superscript'],
    ],

  }

}

