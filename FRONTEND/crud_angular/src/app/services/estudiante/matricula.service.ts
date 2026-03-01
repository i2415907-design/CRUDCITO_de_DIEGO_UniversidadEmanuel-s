import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { MatriculaDto } from '../../models/estudiante/MatriculaDto.model';
import { Observable } from 'rxjs';

/**
 * Matricula CRUD.
 * The backend does NOT expose a MatriculaController; the Matricula table exists
 * (FK: id_estudiante, id_curso) but there is no API. Do not call these methods
 * until a Matricula API is added to the backend.
 */
@Injectable({
  providedIn: 'root'
})
export class MatriculaService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/api/Matricula`;

  getAll(): Observable<MatriculaDto[]> {
    return this.http.get<MatriculaDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<MatriculaDto> {
    return this.http.get<MatriculaDto>(`${this.apiUrl}/${id}`);
  }

  create(data: MatriculaDto): Observable<MatriculaDto> {
    return this.http.post<MatriculaDto>(this.apiUrl, data);
  }

  update(data: MatriculaDto): Observable<MatriculaDto> {
    return this.http.put<MatriculaDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
