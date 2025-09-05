import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './supporting_files/shared/components/layouts/main-layout/main-layout.component';
import { PreloadModule } from './supporting_files/shared/services/preload-module.service';
import { LoginLayoutComponent } from './supporting_files/shared/components/layouts/login-layout/login-layout.component';
import { AuthGuard } from './supporting_files/shared/services/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '',
    component: LoginLayoutComponent,
    children: [
      {
        path: 'login',
        loadChildren: () => import('./views/signin/signin.module').then(m => m.SigninModule),
        data: { preload: true }
      }
    ]
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./views/dashboard/dashboard.module').then(m => m.DashboardModule),
        canLoad: [AuthGuard],
        data: { preload: false }
      },
      {
        path: 'preferences',
        loadChildren: () => import('./views/masters/masters.module').then(m => m.MastersModule),
        canLoad: [AuthGuard],
        data: { preload: false }
      },
      {
        path: 'worklist',
        loadChildren: () => import('./views/worklist/worklist.module').then(m => m.WorklistModule),
        canLoad: [AuthGuard],
        data: { preload: false }
      },
      {
        path: 'billing',
        loadChildren: () => import('./views/billing/billing.module').then(m => m.BillingModule),
        canLoad: [AuthGuard],
        data: { preload: false }
      },
      {
        path: 'reports',
        loadChildren: () => import('./views/reports/reports.module').then(m => m.ReportsModule),
        canLoad: [AuthGuard],
        data: { preload: false }
      },
      {
        path: 'sampling',
        loadChildren: () => import('./views/sampling/sampling.module').then(m => m.SamplingModule),
        canLoad: [AuthGuard],
        data: { preload: false }
      }
    ]
  },
  {
    path: 'sessions',
    loadChildren: () => import('./supporting_files/sessions/sessions.module').then(m => m.SessionsModule)
  },
  { path: 'patient-dashboard', loadChildren: () => import('./views/patient-dashboard/patient-dashboard.module').then(m => m.PatientDashboardModule) },
  { path: 'patient-login', loadChildren: () => import('./views/patient-login/patient-login.module').then(m => m.PatientLoginModule) },
  {
    path: '**',
    redirectTo: 'sessions'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true, preloadingStrategy: PreloadModule })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
