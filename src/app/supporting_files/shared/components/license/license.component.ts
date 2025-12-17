import { Component, OnDestroy } from '@angular/core';
import { HttpCoreApiService } from '../../services/common/http-core-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { showErrorMessage } from '../../util/raster-utils';
import { lisBaseUrl } from '../../util/constants';
import { FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-license',
  templateUrl: './license.component.html',
  styleUrls: ['./license.component.scss']
})
export class LicenseComponent implements OnDestroy {

  private mlkDownloadUrl = lisBaseUrl + 'download';
  private mrkUploadUrl = lisBaseUrl + 'upload';
  public LicenseFileControl = new FormControl();
  constructor(public dialogRef: MatDialogRef<LicenseComponent>,
    private coreApiService: HttpCoreApiService,
    private matSnackBar: MatSnackBar) {

  }

  ngOnDestroy(): void {

  }

  public licenseFile!: any;


  onFileChange(event: any): void {
    this.licenseFile = event.target.files[0];
    const allowedExtensions = ['dat'];
    const fileExtension = this.licenseFile.name.split('.').pop()?.toLowerCase();

    if (fileExtension && allowedExtensions.includes(fileExtension)) {
      // Display image preview
      const reader = new FileReader();
      reader.readAsDataURL(this.licenseFile);
    }
  }


  public clearImageField() {
    this.licenseFile = null
    this.LicenseFileControl.setValue(null);
    this.LicenseFileControl.updateValueAndValidity();
    const fileInput = document.getElementById('file') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }

  }

  // public downloadMlkFile() {
  //   this.coreApiService.getResponse(this.mlkDownloadUrl, (response: any) => {
  //     // this.openBrowserPrintDialog(data);
  //     const url = window.URL.createObjectURL(response);
  //     const a = document.createElement('a');
  //     a.href = url;
  //     a.download = this.getFileNameFromContentDisposition(response.headers?.get('Content-Disposition'));
  //     document.body.appendChild(a);
  //     a.click();
  //     window.URL.revokeObjectURL(url);
  //     document.body.removeChild(a);
  //   }, error => {
  //     showErrorMessage(this.matSnackBar, error);
  //   }, undefined, 'blob');
  // }

  public downloadMlkFile() {

    this.coreApiService.getBlobResponse(
      this.mlkDownloadUrl,
      (response) => {

        const blob = response.body!;
        const cd = response.headers.get('Content-Disposition');
        const fileName = this.getFileNameFromContentDisposition(cd);

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();

        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      },
      (error) => {
        showErrorMessage(this.matSnackBar, error);
      }
    );
  }


  // private getFileNameFromContentDisposition(contentDisposition: string | null): string {
  //   if (!contentDisposition) return 'Rml_Lis_License.dat';
  //   const matches = /filename="([^"]*)"/.exec(contentDisposition);
  //   return matches ? matches[1] : 'Rml_Lis_License.dat';
  // }

  private getFileNameFromContentDisposition(cd: string | null): string {
    if (!cd) return 'Rml_Lis_License.dat';

    // Works for ANY format: attachment; filename="abc.xyz"
    // Also works for form-data; name="x"; filename="abc.xyz"
    const match = cd.match(/filename\*?=(?:UTF-8''|")?([^\";\n]+)/i);

    return match && match[1] ? match[1].replace(/"/g, '') : 'Rml_Lis_License.dat';
  }




  public updateLicense() {

    const file: File | null = this.licenseFile;

    if (!file) {
      console.error('No file selected.');
      return;
    }

    this.coreApiService.saveAsFormData(this.mrkUploadUrl, 'file', null, this.licenseFile, (response: any) => {

    }, (error) => {
      showErrorMessage(this.matSnackBar, error);
    });
  }

}
