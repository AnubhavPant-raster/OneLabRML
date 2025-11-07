import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { BehaviorSubject } from 'rxjs';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { AbstractMastersDirective } from '../masters/base/abstract-masters.directive';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { DomSanitizer } from '@angular/platform-browser';
import { PaginationService } from 'src/app/supporting_files/shared/services/common/pagination.service';
import { TranslateService } from '@ngx-translate/core';
import { PrintTemplateEnum } from 'src/app/supporting_files/shared/enums/print-template-enum.enum';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-dashboard',
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.scss']
})
export class PatientDashboardComponent extends AbstractMastersDirective implements OnInit {

  reportForm!: FormGroup;
  displayedColumns: string[] = ['id', 'date', 'labNo', 'action'];
  public printTemplateEnum = PrintTemplateEnum.labReport;
  reportData: any[] = [];
  loading = new BehaviorSubject<boolean>(false);

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    coreApiService: HttpCoreApiService,
    matSnackBar: MatSnackBar,
    dialog: MatDialog,
    private router:Router,
    paginationService: PaginationService,
    translateService: TranslateService,
    sanitizer: DomSanitizer
  ) {
    
    super(coreApiService, paginationService, matSnackBar, dialog, fb, translateService, sanitizer, true);
  }

  ngOnInit(): void {
    const loggedInUhid = localStorage.getItem('loggedInUser') || '';

    this.reportForm = this.fb.group({
      uhid: [loggedInUhid, Validators.required],
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required]
    });

    this.reportData = [];
  }

  printReport(element: any): void {
  const token = localStorage.getItem('oauthToken');
  if (!token) {
    alert('User not authenticated!');
    return;
  }

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  this.http.get(`${lisBaseUrl}patient/printReport`, {
    headers,
    params: { labNumber: element.lab_number },
    responseType: 'blob'   
  }).subscribe({
    next: (res: Blob) => {
      const fileURL = URL.createObjectURL(res);
      const printWindow = window.open(fileURL);
      if (printWindow) {
        printWindow.onload = () => {
          printWindow.focus();
          printWindow.print();
        };
      }
    },
    error: (err) => {
      console.error("Error printing report:", err);
      alert("Failed to print report.");
    }
  });
}


  fetchReport(): void {
    if (this.reportForm.invalid) {
      alert('Please fill all fields correctly.');
      return;
    }

    const token = localStorage.getItem('oauthToken');
    if (!token) {
      alert('User not authenticated!');
      return;
    }

    const { uhid, fromDate, toDate } = this.reportForm.value;
    const fromStr = this.formatDate(fromDate);
    const toStr = this.formatDate(toDate);

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading.next(true);

    this.http
      .post<any[]>(`${lisBaseUrl}patient/findReport?uhid=${uhid}&fromDate=${fromStr}&toDate=${toStr}`, {}, { headers })
      .subscribe({
        next: (res) => {
          this.reportData = Array.isArray(res)?res:[];
          console.log(this.reportData);
          this.loading.next(false);
        },
        error: (err) => {
          console.error(err);
          alert('Failed to fetch report. Maybe invalid token or server error.');
          this.loading.next(false);
        }
      });
  }

  goToPatientLogin():void{
    this.router.navigate(['/patient-login']);
  }

  private formatDate(date: any): string {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  }
}
