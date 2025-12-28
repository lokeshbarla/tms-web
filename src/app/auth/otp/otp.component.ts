import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-otp',
  templateUrl: './otp.component.html'
})
export class OtpComponent {

  otpInput = '';
  email = '';
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {
    this.email = sessionStorage.getItem('resetEmail') || '';

    // Direct access protection
    if (!this.email) {
      this.router.navigate(['/auth/forgot-password']);
    }
  }

  verify() {
    this.error = '';

    if (!this.otpInput) {
      this.error = 'OTP is required';
      return;
    }

    this.auth.verifyOtp(this.email, this.otpInput).subscribe({
      next: (isValid: boolean) => {
        if (isValid) {
          this.router.navigate(['/auth/reset-password']);
        } else {
          this.error = 'Invalid OTP';
        }
      },
      error: () => {
        this.error = 'OTP verification failed';
      }
    });
  }
}
