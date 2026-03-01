import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PersonaContactoDto } from '../../models/contacto/PersonaContactoDto.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonaContactoService {

  http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/api/PersonaContacto`;

  constructor() { }

  /** Backend has no GET all; use getByPersona(idPersona). */
  getByPersona(idPersona: number): Observable<PersonaContactoDto[]> {
    return this.http.get<PersonaContactoDto[]>(`${this.apiUrl}/by-persona/${idPersona}`);
  }

  getById(id: number): Observable<PersonaContactoDto> {
    return this.http.get<PersonaContactoDto>(`${this.apiUrl}/${id}`);
  }

  create(data: PersonaContactoDto): Observable<PersonaContactoDto> {
    return this.http.post<PersonaContactoDto>(this.apiUrl, data);
  }

  update(data: PersonaContactoDto): Observable<PersonaContactoDto> {
    return this.http.put<PersonaContactoDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}