import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-bill-view-dialog',
  templateUrl: './bill-view-dialog.component.html',
  styleUrls: ['./bill-view-dialog.component.scss']
})
export class BillViewDialogComponent {
  bill: any;
  billItem: any;
  ward:any;
  lab_patient_details:any;

  ageTypes = ['YEARS', 'MONTHS', 'DAYS'];

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    this.bill = data.bill;          
    this.billItem = data.billItem;
    this.ward=data.ward;
    this.lab_patient_details=data.lab_patient_details;
  }

  getAgeTypeLabel(value: number) {
    return this.ageTypes[value] || '';
  }
}
