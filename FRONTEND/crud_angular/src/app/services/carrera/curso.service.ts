import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CursoDto } from '../../models/carrera/CursoDto.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/api/Curso`;

  constructor() { }

  /** Backend has no GET all; use getByCarrera(idCarrera). */
  getByCarrera(idCarrera: number): Observable<CursoDto[]> {
    return this.http.get<CursoDto[]>(`${this.apiUrl}/by-carrera/${idCarrera}`);
  }

  getById(id: number): Observable<CursoDto> {
    return this.http.get<CursoDto>(`${this.apiUrl}/${id}`);
  }

  create(data: CursoDto): Observable<CursoDto> {
    return this.http.post<CursoDto>(this.apiUrl, data);
  }

  update(data: CursoDto): Observable<CursoDto> {
    return this.http.put<CursoDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}