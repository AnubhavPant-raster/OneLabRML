import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { AuthGuard } from 'src/app/supporting_files/shared/services/auth/auth.guard';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'dashboard1',
        component: DashboardComponent,
        data: {
          componentName: 'DASHBOARD',
          moduleName: 'Dashboard'
        },
        canActivate: [AuthGuard]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
