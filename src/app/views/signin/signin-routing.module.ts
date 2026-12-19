import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SigninComponent } from './signin.component';
import { AuthGuard } from 'src/app/supporting_files/shared/services/auth/auth.guard';
import { LicenseCreationComponent } from './license-creation/license-creation.component';

export const SIGNINROUTES: Routes = [
  {
    path: '',
    component: SigninComponent,
    // canLoad: [AuthGuard],
  },
  {
    path:'license-creation',
    component:LicenseCreationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(SIGNINROUTES)],
  exports: [RouterModule]
})
export class SigninRoutingModule { }
