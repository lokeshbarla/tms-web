import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Shipper } from '../../models/shipper.model';


@Injectable({ providedIn: 'root' })
export class ShipperService {

  private apiUrl = 'http://localhost:8080/api/shippers';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Shipper[]> {
    return this.http.get<Shipper[]>(this.apiUrl);
  }

  getById(id: number): Observable<Shipper> {
    return this.http.get<Shipper>(`${this.apiUrl}/${id}`);
  }

  add(shipper: Shipper): Observable<Shipper> {
    return this.http.post<Shipper>(this.apiUrl, shipper);
  }

  update(id: number, shipper: Shipper): Observable<Shipper> {
    return this.http.put<Shipper>(`${this.apiUrl}/${id}`, shipper);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
