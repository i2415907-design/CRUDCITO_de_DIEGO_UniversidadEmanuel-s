import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { EstudianteDto } from '../../models/estudiante/EstudianteDto.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {

  http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/api/Estudiante`;

  constructor() { }

  /** Backend has no GET all; use getByPersona(idPersona) or getById(id). */
  getByPersona(idPersona: number): Observable<EstudianteDto[]> {
    return this.http.get<EstudianteDto[]>(`${this.apiUrl}/by-persona/${idPersona}`);
  }

  getById(id: number): Observable<EstudianteDto> {
    return this.http.get<EstudianteDto>(`${this.apiUrl}/${id}`);
  }

  create(data: EstudianteDto): Observable<EstudianteDto> {
    return this.http.post<EstudianteDto>(this.apiUrl, data);
  }

  update(data: EstudianteDto): Observable<EstudianteDto> {
    return this.http.put<EstudianteDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}