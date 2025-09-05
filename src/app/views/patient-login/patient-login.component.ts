import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { lisBaseUrl } from 'src/app/supporting_files/shared/util/constants';

@Component({
  selector: 'app-patient-login',
  templateUrl: './patient-login.component.html',
  styleUrls: ['./patient-login.component.scss']
})
export class PatientLoginComponent implements OnInit {

  patientLoginForm!: FormGroup;
  formOnSubmit = false;
  isLoaderActive = false;   
  isLoginActive = false;    

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.patientLoginForm = this.fb.group({
      uhid: ['', Validators.required],
      otp: ['', Validators.required]
    });
  }

  sendOtp(): void {
    const uhid = this.patientLoginForm.get('uhid')?.value;
    if (!uhid) {
      alert('Please enter UHID before requesting OTP.');
      return;
    }

    this.isLoaderActive = true;

    this.http.post(`${lisBaseUrl}getOtpByUhid?uhid=${uhid}`, {}, { responseType: 'text' })
      .subscribe({
        next: (res) => {
          console.log('OTP API response:', res);
          alert('OTP sent successfully');
        },
        error: (err) => {
          console.error('Error sending OTP:', err);
          alert('Failed to send OTP');
        },
        complete: () => this.isLoaderActive = false
      });
  }

  goBack(): void {
    this.router.navigate(['/login']); 
  }


  onSubmit(): void {
    if (this.patientLoginForm.invalid) {
      alert('Please fill all fields correctly.');
      return;
    }

    this.formOnSubmit = true;
    this.isLoginActive = true;   
    const { uhid, otp } = this.patientLoginForm.value;

    this.http.post<any>(`${lisBaseUrl}validateOtp?uhid=${uhid}&otp=${otp}`, {})
      .subscribe({
        next: (res) => {
          console.log('Login success:', res);

          localStorage.setItem('oauthToken', res.token);
          localStorage.setItem('loggedInUser', uhid);
          localStorage.setItem('state', 'PATIENT');

          this.router.navigate(['/patient-dashboard']);
        },
        error: (err) => {
          console.error('Login error:', err);
          alert('Invalid OTP or UHID');
        },
        complete: () => {
          this.formOnSubmit = false;
          this.isLoginActive = false; 
        }
      });
  }
}
