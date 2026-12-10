import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_CONSTANTS } from '../constants/api.constants';
import { Observable } from 'rxjs';
import { UsersResponse, User as UserResponse, CreateUserRequest } from '../../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class User {
  private http = inject(HttpClient);
  private readonly baseUrl = `${API_CONSTANTS.BASE_URL}`;

  getUsers(limit = 10, skip = 0): Observable<UsersResponse> {
    return this.http.get<UsersResponse>(`${this.baseUrl}/users?limit=${limit}&skip=${skip}`);
  }

  getUserById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.baseUrl}/users/${id}`);
  }

  createUser(payload: CreateUserRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(`${this.baseUrl}/user/add`, payload);
  }

  updateUser(id: number, payload: Partial<UserResponse>): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.baseUrl}/user/${id}`, payload);
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.baseUrl}/user/${id}`);
  }
}
