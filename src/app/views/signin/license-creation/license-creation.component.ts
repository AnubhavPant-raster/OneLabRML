import { Component, Optional } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LicenseComponent } from 'src/app/supporting_files/shared/components/license/license.component';
import { HttpCoreApiService } from 'src/app/supporting_files/shared/services/common/http-core-api.service';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';
import { showErrorMessage } from 'src/app/supporting_files/shared/util/raster-utils';

@Component({
  selector: 'app-license-creation',
  templateUrl: './license-creation.component.html',
  styleUrls: ['./license-creation.component.scss']
})
export class LicenseCreationComponent {
  private mlkDownloadUrl = lisBaseUrl + 'download';
  private mrkUploadUrl = lisBaseUrl + 'upload';
  public LicenseFileControl = new FormControl();
  constructor(
    private coreApiService: HttpCoreApiService,
    private matSnackBar: MatSnackBar,
    private router:Router) {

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

  public downloadMlkFile() {

    this.coreApiService.getBlobResponse(
      this.mlkDownloadUrl,
      (response) => {

        console.log("RAW RESPONSE:", response);
        console.log("HEADERS:", response.headers);
        console.log("CD:", response.headers?.get('Content-Disposition'));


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


  private getFileNameFromContentDisposition(cd: string | null): string {
    if (!cd) return 'Lis_LK.dat';

    const match = cd.match(/filename\*?=(?:UTF-8''|")?([^\";\n]+)/i);

    return match && match[1] ? match[1].replace(/"/g, '') : 'Lis_LK.dat';
  }


  public updateLicense() {
    if (!this.licenseFile) {
      console.error("No file selected.");
      return;
    }

    this.coreApiService.saveAsFormDataPlain(
      this.mrkUploadUrl,
      this.licenseFile,
      (response) => {
        console.log("UPLOAD RESPONSE =", response);

        this.matSnackBar.open("License Updated Successfully!", "OK", {
          duration: 3000,
        });

        
        localStorage.clear();
        sessionStorage.clear();

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 800);
      },
      (error) => {
        showErrorMessage(this.matSnackBar, error);
      }
    );
  }


}
