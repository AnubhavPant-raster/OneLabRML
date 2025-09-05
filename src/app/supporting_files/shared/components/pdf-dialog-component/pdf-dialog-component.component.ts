import { Component, HostBinding, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-pdf-dialog-component',
  templateUrl: './pdf-dialog-component.component.html',
  styleUrls: ['./pdf-dialog-component.component.scss']
})
export class PdfDialogComponentComponent {

  content: SafeResourceUrl;
  @HostBinding('class.full-height') fullHeight = true;

  constructor(@Inject(MAT_DIALOG_DATA) public data: { content: SafeResourceUrl }, public dialogRef: MatDialogRef<PdfDialogComponentComponent>) {
    this.content = data.content;
  }

  ngOnInit(): void {

  }

}
