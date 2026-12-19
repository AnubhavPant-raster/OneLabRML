import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from 'src/app/supporting_files/shared/services/auth/auth.guard';
import { BillSamplingComponent } from './bill-sampling/bill-sampling.component';
import { RequestSamplingComponent } from './request-sampling/request-sampling.component';
import { SamplingComponent } from './sampling/sampling.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'bill-sampling',
        component: BillSamplingComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'BILL-SAMPLING',
          moduleName: 'Sampling'
        },
        children: [
          {
            path: '',
            data: {
              componentName: 'BILL-SAMPLING',
              moduleName: 'Sampling'
            },
            children: [
              {
                path: 'sampling',
                component: SamplingComponent,
                canActivate: [AuthGuard],
                data: {
                  componentName: 'Test Sampling',
                  moduleName: [{
                    subModuleName: 'Sampling',
                    subComponentName: {
                      label: 'BILL-SAMPLING',
                      url: '/bill-sampling/sampling'
                    }
                  }]
                },
              },
            ]
          }
        ]
      },
      {
        path: 'request-sampling',
        component: RequestSamplingComponent,
        canActivate: [AuthGuard],
        data: {
          componentName: 'REQUEST-SAMPLING',
          moduleName: 'Sampling'
        },
        children: [

        ]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SamplingRoutingModule { }
