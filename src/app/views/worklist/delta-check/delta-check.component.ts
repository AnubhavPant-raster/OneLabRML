import { HttpClient, HttpParams } from '@angular/common/http';
import { AfterViewInit, ChangeDetectorRef, Component, ComponentFactoryResolver, ElementRef, HostBinding, Inject, OnInit, Renderer2, ViewChild, ViewContainerRef, ViewEncapsulation } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { LabPatient } from 'src/app/supporting_files/shared/models/labpatient';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-delta-check',
  templateUrl: './delta-check.component.html',
  styleUrls: ['./delta-check.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class DeltaCheckComponent implements OnInit {

  @HostBinding('class.full-height') fullHeight = true;
  @ViewChild('dynamicContent', { static: true }) dynamicContent!: ElementRef;

  public labPatient = new LabPatient();

  htmlContent!: SafeHtml;
  private htmlUrl = 'assets/html/deltaCheck.html';
  private deltaCheckUrl = lisBaseUrl + 'generate-deltaCheck';

  constructor(public dialogRef: MatDialogRef<DeltaCheckComponent>,
    private coreApiService: HttpCoreApiService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: HttpClient,
    private sanitizer: DomSanitizer,
    private matSnackBar: MatSnackBar,
    private cdRef: ChangeDetectorRef,
    private renderer: Renderer2) {
    if (this.data) {
      this.labPatient = this.data.object;
    }

  }


  ngOnInit(): void {

    let params: HttpParams = new HttpParams();
    params = params.append('uhid', this.labPatient?.bill?.uhid);
    this.coreApiService.getResponse(this.deltaCheckUrl, ((data: any) => {
      this.htmlContent = this.sanitizer.bypassSecurityTrustHtml(data);
      this.cdRef.detectChanges();
    }), (error) => {
      showErrorMessage(this.matSnackBar, error);
    }, params, 'text');


    // this.http.get(this.htmlUrl, { responseType: 'text' }).subscribe(
    //   data => {
    //     this.htmlContent = this.sanitizer.bypassSecurityTrustHtml(data);
    //     this.cdRef.detectChanges();
    //   },
    //   error => console.error('Error fetching HTML content', error)
    // );


  }




}
