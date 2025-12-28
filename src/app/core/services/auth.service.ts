import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private base = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  signup(email: string, password: string): Observable<any> {
    return this.http.post(
      `${this.base}/signup`,
      { email, password },
      { responseType: 'text' }
    );
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(
      `${this.base}/login`,
      { email, password },
      { responseType: 'text' }
    );
  }

  sendOtp(email: string): Observable<any> {
    // store email for reset flow
    sessionStorage.setItem('resetEmail', email);

    return this.http.post(
      `${this.base}/send-otp`,
      { email },
      { responseType: 'text' }
    );
  }

  verifyOtp(email: string, otp: string): Observable<any> {
    return this.http.post(
      `${this.base}/verify-otp`,
      { email, otp }
    );
  }

  // ✅ FIXED METHOD (IMPORTANT)
  resetPassword(email: string, newPassword: string): Observable<any> {
    return this.http.post(
      `${this.base}/reset-password`,
      { email, newPassword },
      { responseType: 'text' }
    );
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
