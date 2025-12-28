import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  email = '';
  otpFromBackend = '';
  showOtpPopup = false;
  errorMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  sendOtp() {
    this.errorMessage = '';
    this.showOtpPopup = false;

    if (!this.email) {
      this.errorMessage = 'Email is required';
      return;
    }

    this.auth.sendOtp(this.email).subscribe({
      next: (otp: string) => {
        this.otpFromBackend = otp;
        this.showOtpPopup = true;

        // Go to reset-password after 3 seconds
        setTimeout(() => {
          this.router.navigate(['/auth/reset-password'], {
            state: { email: this.email }
          });
        }, 3000);
      },
      error: (err) => {
        if (err.status === 404) {
          this.errorMessage = 'Email not found';
        } else {
          this.errorMessage = 'Something went wrong';
        }
      }
    });
  }
}
