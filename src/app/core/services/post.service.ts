import { inject, Injectable } from '@angular/core';
import { CreatePostRequest, Post as PostInterface, PostResponse } from '../../models/post.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { API_CONSTANTS } from '../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class Post {
  private http = inject(HttpClient);
  private apiUrl = `${API_CONSTANTS.BASE_URL}`;

  getPosts(limit = 10, skip = 0): Observable<PostResponse> {
    return this.http.get<PostResponse>(`${this.apiUrl}/posts?limit=${limit}&skip=${skip}`);
  }

  getPostById(id: number): Observable<PostInterface> {
    return this.http.get<PostInterface>(`${this.apiUrl}/posts/${id}`);
  }

  createPost(payload: CreatePostRequest): Observable<PostInterface> {
    return this.http.post<PostInterface>(`${this.apiUrl}/posts/add`, payload);
  }

  searchPost(query: string, limit = 10, skip = 0): Observable<PostResponse> {
    return this.http.get<PostResponse>(
      `${this.apiUrl}/posts/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`,
    );
  }

  updatePost(id: number, payload: Partial<PostInterface>): Observable<PostInterface> {
    return this.http.put<PostInterface>(`${this.apiUrl}/posts/${id}`, payload);
  }

  deletePost(id: number): Observable<PostInterface> {
    return this.http.delete<PostInterface>(`${this.apiUrl}/posts/${id}`);
  }
}
