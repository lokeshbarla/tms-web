import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Load } from '../../models/load.model';


@Injectable({ providedIn: 'root' })
export class LoadService {

  private apiUrl = 'http://localhost:8080/api/loads';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Load[]> {
    return this.http.get<Load[]>(this.apiUrl);
  }

  getById(id: number): Observable<Load> {
    return this.http.get<Load>(`${this.apiUrl}/${id}`);
  }

  add(load: Load): Observable<Load> {
    return this.http.post<Load>(this.apiUrl, load);
  }

  update(id: number, load: Load): Observable<Load> {
    return this.http.put<Load>(`${this.apiUrl}/${id}`, load);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
