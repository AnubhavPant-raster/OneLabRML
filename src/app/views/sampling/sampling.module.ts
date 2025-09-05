import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SamplingRoutingModule } from './sampling-routing.module';
import { BillSamplingComponent } from './bill-sampling/bill-sampling.component';
import { MatCardModule } from '@angular/material/card';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { RiFlexLayoutModule } from 'ri-flex-layout';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SharedModule } from 'src/app/supporting_files/shared/shared.module';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { A11yModule } from '@angular/cdk/a11y';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { RequestSamplingComponent } from './request-sampling/request-sampling.component';
import { SamplingComponent } from './sampling/sampling.component';
import { MatRadioModule } from '@angular/material/radio';


@NgModule({
  declarations: [
    BillSamplingComponent,
    RequestSamplingComponent,
    SamplingComponent
  ],
  imports: [
    CommonModule,
    SamplingRoutingModule,
    CommonModule,
    RiFlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    MatSelectModule,
    MatCheckboxModule,
    MatListModule,
    MatButtonModule,
    MatPaginatorModule,
    MatTableModule,
    NgScrollbarModule,
    MatFormFieldModule,
    MatCardModule,
    SharedModule,
    MatIconModule,
    MatAutocompleteModule,
    MatProgressBarModule,
    MatSortModule,
    MatTooltipModule,
    A11yModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatRadioModule
  ]
})
export class SamplingModule { }
