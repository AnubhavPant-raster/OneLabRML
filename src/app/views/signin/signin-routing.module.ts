import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SigninComponent } from './signin.component';
import { AuthGuard } from 'src/app/supporting_files/shared/services/auth/auth.guard';

export const SIGNINROUTES: Routes = [
  {
    path: '',
    component: SigninComponent,
    canLoad: [AuthGuard],
  }
];

@NgModule({
  imports: [RouterModule.forChild(SIGNINROUTES)],
  exports: [RouterModule]
})
export class SigninRoutingModule { }
