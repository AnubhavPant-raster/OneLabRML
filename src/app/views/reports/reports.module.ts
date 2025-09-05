import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportsRoutingModule } from './reports-routing.module';
import { PendingTestReportComponent } from './pending-test-report/pending-test-report.component';
import { SharedModule } from 'src/app/supporting_files/shared/shared.module';
import { RiFlexLayoutModule } from 'ri-flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatListModule } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DatewisePatientCountReportComponent } from './datewise-patient-count-report/datewise-patient-count-report.component';
import { CenterwisePatientCountReportComponent } from './centerwise-patient-count-report/centerwise-patient-count-report.component';
import { MonthlyStatementReportComponent } from './monthly-statement-report/monthly-statement-report.component';
import { SummaryReportComponent } from './summary-report/summary-report.component';
import { TestwiseCountReportComponent } from './testwise-count-report/testwise-count-report.component';
import { ResearchReportComponent } from './research-report/research-report.component';
import { WorksheetReportComponent } from './worksheet-report/worksheet-report.component';
import { A11yModule } from '@angular/cdk/a11y';
import { TatReportComponent } from './tat-report/tat-report.component';


@NgModule({
  declarations: [
    PendingTestReportComponent,
    DatewisePatientCountReportComponent,
    CenterwisePatientCountReportComponent,
    MonthlyStatementReportComponent,
    SummaryReportComponent,
    TestwiseCountReportComponent,
    ResearchReportComponent,
    WorksheetReportComponent,
    TatReportComponent
  ],
  imports: [
    CommonModule,
    ReportsRoutingModule,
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
    A11yModule
  ]
})
export class ReportsModule { }
