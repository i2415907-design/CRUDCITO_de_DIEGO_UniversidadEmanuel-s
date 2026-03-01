import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CarreraDto } from '../../models/carrera/CarreraDto.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarreraService {

  http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/api/Carrera`;

  constructor() { }

  getAll(): Observable<CarreraDto[]> {
    return this.http.get<CarreraDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<CarreraDto> {
    return this.http.get<CarreraDto>(`${this.apiUrl}/${id}`);
  }

  create(data: CarreraDto): Observable<CarreraDto> {
    return this.http.post<CarreraDto>(this.apiUrl, data);
  }

  update(data: CarreraDto): Observable<CarreraDto> {
    return this.http.put<CarreraDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}