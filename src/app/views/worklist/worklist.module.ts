import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorklistRoutingModule } from './worklist-routing.module';
import { ResultWorklistComponent } from './result-worklist/result-worklist.component';
import { InterfaceResultWorklistComponent } from './interface-result-worklist/interface-result-worklist.component';
import { RiFlexLayoutModule } from 'ri-flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { EmptyComponent } from './empty/empty.component';
import { SharedModule } from "../../supporting_files/shared/shared.module";
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatRadioModule } from '@angular/material/radio';
import { ResultEntryComponent } from './result-entry/result-entry.component';
import { NumericDialogComponent } from './result-entry/numeric-dialog/numeric-dialog.component';
import { ResultEntryFormComponent } from './result-entry/result-entry-form/result-entry-form.component';
import { TestListDialogComponent } from './result-entry/test-list-dialog/test-list-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { PrintListComponent } from './print-list/print-list.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmResultsComponent } from './result-entry/confirm-results/confirm-results.component';
import { A11yModule } from '@angular/cdk/a11y';
import { ResultAndReportComponent } from './result-and-report/result-and-report.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DeltaCheckComponent } from './delta-check/delta-check.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatMenuModule } from '@angular/material/menu';
import { ChangeMethodologyDialogComponent } from './result-entry/change-methodology-dialog/change-methodology-dialog.component';
import { ChartViewerComponent } from './chart-viewer/chart-viewer.component';
import { NgxEchartsModule } from 'ngx-echarts';
import { MatTabsModule } from '@angular/material/tabs';
import { ResultEditorComponent } from './result-entry/result-editor/result-editor.component';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { WorkOrderComponent } from './work-order/work-order.component';
import { ResendDialogueComponent } from './resend-dialogue/resend-dialogue.component';
import { GeneralTemplateComponent } from './result-entry/general-template/general-template.component';
import { QcReportComponent } from './qc-report/qc-report.component';
import { ColorPickerModule } from 'ngx-color-picker';



@NgModule({
    declarations: [
        ResultWorklistComponent,
        InterfaceResultWorklistComponent,
        EmptyComponent,
        ResultEntryComponent,
        NumericDialogComponent,
        ResultEntryFormComponent,
        TestListDialogComponent,
        PrintListComponent,
        ConfirmResultsComponent,
        ResultAndReportComponent,
        DeltaCheckComponent,
        ChangeMethodologyDialogComponent,
        ChartViewerComponent,
        ResultEditorComponent,
        WorkOrderComponent,
        ResendDialogueComponent,
        GeneralTemplateComponent,
        QcReportComponent
    ],
    imports: [
    CommonModule,
    WorklistRoutingModule,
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
    A11yModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatTabsModule,
    MatMenuModule,
    NgxEchartsModule.forRoot({
        echarts: () => import('echarts')
    }),
    AngularEditorModule,
    ColorPickerModule
]
})
export class WorklistModule { }
