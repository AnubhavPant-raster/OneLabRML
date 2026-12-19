import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-license-status',
  templateUrl: './license-status.component.html',
  styleUrls: ['./license-status.component.scss']
})
export class LicenseStatusComponent {
  message!: string;
  statusLabel!: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { days: number },
    private dialogRef: MatDialogRef<LicenseStatusComponent>
  ) {
    const days = data.days;

    if (days >= 30) {
      this.statusLabel = 'Active';
      this.message = 'License is Active.';
    } else if (days > 0 && days < 30) {
      this.statusLabel = 'Expiring Soon';
      this.message = `License will expire in ${days} day(s).`;
    } else {
      this.statusLabel = 'Expired';
      this.message = 'License has expired!';
    }
  }

  close(): void {
    localStorage.setItem('licensePopupAcknowledged', 'true');
    this.dialogRef.close();
  }
}
