import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SIGNINROUTES, SigninRoutingModule } from './signin-routing.module';
import { SigninComponent } from './signin.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/supporting_files/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RiFlexLayoutModule } from 'ri-flex-layout';
import { A11yModule } from '@angular/cdk/a11y';
import { LicenseCreationComponent } from './license-creation/license-creation.component';
import { LicenseStatusComponent } from './license-status/license-status.component';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [
    SigninComponent,
    LicenseCreationComponent,
    LicenseStatusComponent
  ],
  imports: [
    CommonModule,
    SigninRoutingModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild(SIGNINROUTES),
    MatProgressBarModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatCardModule,
    MatSelectModule,
    MatToolbarModule,
    MatTooltipModule,
    MatCheckboxModule,
    MatIconModule,
    RiFlexLayoutModule,
    ReactiveFormsModule,
    SharedModule,
    A11yModule

  ]
})
export class SigninModule { }
