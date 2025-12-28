import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html'
})
export class SignupComponent {

  email = '';
  password = '';
  message = '';
  error = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  signup() {
    this.message = '';
    this.error = '';

    // Basic validation
    if (!this.email || !this.password) {
      this.error = 'Email and password are required';
      return;
    }

    this.loading = true;

    this.auth.signup(this.email, this.password).subscribe({
      next: (res) => {
        this.loading = false;

        // Backend returns success message
        this.message = res;

        // Redirect to login after short delay
        setTimeout(() => {
          this.router.navigate(['/auth/login']);
        }, 1000);
      },
      error: (err) => {
        this.loading = false;

        if (err.status === 409) {
          this.error = 'Email already exists';
        } else {
          this.error = 'Signup failed. Please try again';
        }
      }
    });
  }
}
