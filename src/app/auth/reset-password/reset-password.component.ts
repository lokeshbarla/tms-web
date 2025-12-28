import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html'
})
export class ResetPasswordComponent {

  email = '';
  newPassword = '';
  otp = ''; // user enters OTP here
  message = '';
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {
    this.email = sessionStorage.getItem('resetEmail') || '';

    if (!this.email) {
      this.router.navigate(['/auth/forgot-password']);
    }
  }

  reset() {
    this.message = '';
    this.error = '';

    if (!this.newPassword || !this.otp) {
      this.error = 'OTP and new password are required';
      return;
    }

    // Step 1: Verify OTP
    this.auth.verifyOtp(this.email, this.otp).subscribe({
      next: (isValid: boolean) => {
        if (isValid) {
          // Step 2: OTP correct → reset password
          this.auth.resetPassword(this.email, this.newPassword).subscribe({
            next: () => {
              this.message = 'Password updated successfully';
              sessionStorage.removeItem('resetEmail');
              setTimeout(() => this.router.navigate(['/auth/login']), 1000);
            },
            error: () => {
              this.error = 'Failed to update password';
            }
          });
        } else {
          this.error = 'Incorrect OTP';
        }
      },
      error: () => {
        this.error = 'OTP verification failed';
      }
    });
  }
}
