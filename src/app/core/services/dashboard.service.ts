import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_CONSTANTS } from '../constants/api.constants';
import { Observable } from 'rxjs';
import { DashboardPostsResponse, DashboardUserResponse } from '../../models/dashboard.model';

@Injectable({
  providedIn: 'root',
})
export class Dashboard {
  private http = inject(HttpClient);
  private readonly apiUrl = `${API_CONSTANTS.BASE_URL}`;

  getUsers(): Observable<DashboardUserResponse> {
    return this.http.get<DashboardUserResponse>(`${this.apiUrl}/users?limit=5`);
  }

  getPost(): Observable<DashboardPostsResponse> {
    return this.http.get<DashboardPostsResponse>(`${this.apiUrl}/posts?limit=5`);
  }

  getAllUsers(): Observable<DashboardUserResponse> {
    return this.http.get<DashboardUserResponse>(`${this.apiUrl}/users?limit=0`);
  }

  getAllPost(): Observable<DashboardPostsResponse> {
    return this.http.get<DashboardPostsResponse>(`${this.apiUrl}/posts?limit=0`);
  }
}
