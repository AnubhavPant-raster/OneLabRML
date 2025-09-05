import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PatientLoginRoutingModule } from './patient-login-routing.module';
import { PatientLoginComponent } from './patient-login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {  MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';


@NgModule({
  declarations: [
    PatientLoginComponent
  ],
  imports: [
    CommonModule,
    PatientLoginRoutingModule,
    FormsModule,
    MatCardModule,
    ReactiveFormsModule,
    MatProgressBarModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule
  ]
})
export class PatientLoginModule { }
