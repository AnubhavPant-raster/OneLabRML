import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ResultWorklistComponent } from "./result-worklist/result-worklist.component";
import { InterfaceResultWorklistComponent } from "./interface-result-worklist/interface-result-worklist.component";
import { EmptyComponent } from "./empty/empty.component";
import { ResultEntryComponent } from "./result-entry/result-entry.component";
import { PrintListComponent } from "./print-list/print-list.component";
import { ResultAndReportComponent } from "./result-and-report/result-and-report.component";
import { AuthGuard } from "src/app/supporting_files/shared/services/auth/auth.guard";
import { ChartViewerComponent } from "./chart-viewer/chart-viewer.component";
import { ResultEditorComponent } from "./result-entry/result-editor/result-editor.component";
import { WorkOrderComponent } from "./work-order/work-order.component";
import { QcReportComponent } from "./qc-report/qc-report.component";

const WORKLIST_ROUTES: Routes = [
  {
    path: "",
    children: [
      {
        path: "pending-worklist",
        component: ResultWorklistComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "PENDING-WORKLIST",
          moduleName: "Worklist",
        },
        children: [
          {
            path: "",
            data: {
              componentName: "PENDING-WORKLIST",
              moduleName: "Worklist",
            },
            children: [
              {
                path: "result-entry",
                component: ResultEntryComponent,
                canActivate: [AuthGuard],
                data: {
                  componentName: "Result Entry",
                  moduleName: [
                    {
                      subModuleName: "Worklist",
                      subComponentName: {
                        label: "PENDING-WORKLIST",
                        url: "/worklist/pending-worklist",
                      },
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        path: "confirm-worklist",
        component: InterfaceResultWorklistComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "CONFIRM-WORKLIST",
          moduleName: "Worklist",
        },
        children: [
          {
            path: "",
            data: {
              componentName: "CONFIRM-WORKLIST",
              moduleName: "Worklist",
            },
            children: [
              {
                path: "result-entry",
                component: ResultEntryComponent,
                canActivate: [AuthGuard],
                data: {
                  componentName: "Result Entry",
                  moduleName: [
                    {
                      subModuleName: "Worklist",
                      subComponentName: {
                        label: "CONFIRM-WORKLIST",
                        url: "/worklist/confirm-worklist",
                      },
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        path: "print-list",
        component: PrintListComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "PRINT-WORKLIST",
          moduleName: "Worklist",
        },
      },
      {
        path: "work-order-list",
        component: WorkOrderComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "WORK-ORDER-VIEW",
          moduleName: "Worklist",
        },
      },
      {
        path: "result-report",
        component: ResultAndReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "RESULT & REPORT",
          moduleName: "Worklist",
        },
      },
      {
        path: "qc-report",
        component: QcReportComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "QC Report",
          moduleName: "Worklist",
        },
      },
      {
        path: "delta-check",
        component: ChartViewerComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: "DELTA-CHECK",
          moduleName: "Worklist",
        },
      },
      {
        path: "empty-data",
        component: EmptyComponent,
        canActivate: [AuthGuard],
      },
      {
        path: "editor",
        component: ResultEditorComponent,
        canActivate: [AuthGuard],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(WORKLIST_ROUTES)],
  exports: [RouterModule],
})
export class WorklistRoutingModule {}
