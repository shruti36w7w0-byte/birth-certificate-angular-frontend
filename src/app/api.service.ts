import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export const API_URL = 'http://127.0.0.1:8000/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}
  get<T = any>(path: string): Observable<T> { return this.http.get<T>(`${API_URL}${path}`); }
  post<T = any>(path: string, body: unknown = {}): Observable<T> { return this.http.post<T>(`${API_URL}${path}`, body); }
  put<T = any>(path: string, body: unknown = {}): Observable<T> { return this.http.put<T>(`${API_URL}${path}`, body); }
  download(path: string): Observable<Blob> { return this.http.get(`${API_URL}${path}`, { responseType: 'blob' }); }
}