import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingTestReportComponent } from './pending-test-report/pending-test-report.component';
import { DatewisePatientCountReportComponent } from './datewise-patient-count-report/datewise-patient-count-report.component';
import { CenterwisePatientCountReportComponent } from './centerwise-patient-count-report/centerwise-patient-count-report.component';
import { MonthlyStatementReportComponent } from './monthly-statement-report/monthly-statement-report.component';
import { SummaryReportComponent } from './summary-report/summary-report.component';
import { TestwiseCountReportComponent } from './testwise-count-report/testwise-count-report.component';
import { ResearchReportComponent } from './research-report/research-report.component';
import { WorksheetReportComponent } from './worksheet-report/worksheet-report.component';
import { AuthGuard } from 'src/app/supporting_files/shared/services/auth/auth.guard';
import { TatReportComponent } from './tat-report/tat-report.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'pending-test-report',
        component: PendingTestReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'PENDING TEST REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'datewise-patient-count-report',
        component: DatewisePatientCountReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'DATE WISE PATIENT COUNT REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'centerwise-patient-count-report',
        component: CenterwisePatientCountReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'CENTER WISE PATIENT COUNT REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'monthly-statement-report',
        component: MonthlyStatementReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'MONTHLY STATEMENT REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'summary-report',
        component: SummaryReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'SUMMARY REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'testwise-count-report',
        component: TestwiseCountReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'TEST WISE COUNT REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'research-report',
        component: ResearchReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'RESEARCH REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'worksheet-report',
        component: WorksheetReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'WORKSHEET REPORT',
          moduleName: 'Reports'
        }
      },
      {
        path: 'tat-report',
        component: TatReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'TAT REPORT',
          moduleName: 'Reports'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportsRoutingModule { }
