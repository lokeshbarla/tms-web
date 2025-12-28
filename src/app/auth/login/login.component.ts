import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] // optional
})
export class LoginComponent {

  email = '';
  password = '';
  remember = false;
  error = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {
    this.error = '';
    this.loading = true;

    // Basic validation
    if (!this.email || !this.password) {
      this.error = 'Email and password are required';
      this.loading = false;
      return;
    }

    this.auth.login(this.email, this.password).subscribe({
      next: (token: string) => {
        // Save JWT token
        this.auth.saveToken(token);

        this.loading = false;
        // Navigate to dashboard after login
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;

        if (err.status === 404) {
          this.error = 'Invalid username';
        } else if (err.status === 401) {
          this.error = 'Incorrect password';
        } else {
          this.error = 'Server error. Please try again';
        }
      }
    });
  }
}
