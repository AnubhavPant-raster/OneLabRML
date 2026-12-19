import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CashBillEntryComponent } from './cash-bill-entry/cash-bill-entry.component';
import { BillExplorerComponent } from './bill-explorer/bill-explorer.component';
import { ReceiptExplorerComponent } from './receipt-explorer/receipt-explorer.component';
import { RiFlexLayoutModule } from 'ri-flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { SharedModule } from 'src/app/supporting_files/shared/shared.module';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSortModule } from '@angular/material/sort';
import { BillingRoutingModule } from './billing-routing.module';
import { MatTooltipModule } from '@angular/material/tooltip';
import { A11yModule } from '@angular/cdk/a11y';
import { MatMenuModule } from '@angular/material/menu';
import { BillViewDialogComponent } from './bill-view-dialog/bill-view-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';



@NgModule({
  declarations: [
    CashBillEntryComponent,
    BillExplorerComponent,
    ReceiptExplorerComponent,
    BillViewDialogComponent
  ],
  imports: [
    BillingRoutingModule,
    CommonModule,
    RiFlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatDialogModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatButtonModule,
    MatPaginatorModule,
    MatTableModule,
    NgScrollbarModule,
    MatFormFieldModule,
    MatCardModule,
    MatChipsModule,
    SharedModule,
    MatIconModule,
    MatAutocompleteModule,
    MatProgressBarModule,
    MatSortModule,
    MatTooltipModule,
    A11yModule,
    MatMenuModule
  ]
})
export class BillingModule { }
