import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthResponse, AuthUser, LoginRequest, SignupRequest } from '../../models/auth.model';
import { catchError, Observable, of, tap } from 'rxjs';
import { API_CONSTANTS } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);

  private apiUrl = `${API_CONSTANTS.BASE_URL}`;

  login(payload: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, payload).pipe(
      tap((response) => {
        sessionStorage.setItem('accessToken', response.accessToken);
        sessionStorage.setItem('refershToken', response.refershToken);
      }),
    );
  }

  signup(payload: SignupRequest) {
    return this.http.post(`${this.apiUrl}/users/add`, payload);
  }

  getCurrentUser(): Observable<AuthResponse> {
    return this.http.get<AuthResponse>(`${this.apiUrl}/auth/me`);
  }

  logout(): void {
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refershToken');
  }

  getToken(): string | null {
    return sessionStorage.getItem('accessToken');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  restoreSession(): Observable<AuthUser | null> {
    if (!this.getToken()) {
      return of(null);
    }
    return this.getCurrentUser().pipe(
      catchError(() => {
        this.logout();
        return of(null);
      }),
    );
  }
}
