import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TipoDocumentoDto } from '../../models/persona/TipoDocumentoDto.model';
import { Observable, of } from 'rxjs';

/**
 * PersonaTipoDocumento has no controller in the backend.
 * Persona.IdTipoDocumento is required (FK); backend defaults to 1 on create.
 * This service returns a static list so the UI can show a selector; id 1 is safe for create.
 */
@Injectable({
  providedIn: 'root'
})
export class TipoDocumentoService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiBaseUrl}/api/TipoDocumento`;

  /** No backend API; return fallback list so Persona forms can use IdTipoDocumento (e.g. 1). */
  getAll(): Observable<TipoDocumentoDto[]> {
    return of([
      { id: 1, codigo: 'DNI', descripcion: 'Documento Nacional de Identidad' },
      { id: 2, codigo: 'CE', descripcion: 'Carné de Extranjería' }
    ]);
  }

  getById(id: number): Observable<TipoDocumentoDto> {
    return this.http.get<TipoDocumentoDto>(`${this.apiUrl}/${id}`);
  }

  create(data: TipoDocumentoDto): Observable<TipoDocumentoDto> {
    return this.http.post<TipoDocumentoDto>(this.apiUrl, data);
  }

  update(data: TipoDocumentoDto): Observable<TipoDocumentoDto> {
    return this.http.put<TipoDocumentoDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}