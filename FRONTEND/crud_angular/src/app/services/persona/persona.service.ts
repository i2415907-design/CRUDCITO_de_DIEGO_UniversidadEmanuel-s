import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PersonaDto } from '../../models/persona/PersonaDto.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonaService {



//inyectar el servicio de httpclient
http = inject(HttpClient);

private apiUrl = `${environment.apiBaseUrl}/api/Persona`;

constructor() { }

  getAll(): Observable<PersonaDto[]> {
    return this.http.get<PersonaDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<PersonaDto> {
    return this.http.get<PersonaDto>(`${this.apiUrl}/${id}`);
  }

  create(data: PersonaDto):Observable<PersonaDto> {
    return this.http.post<PersonaDto>(this.apiUrl, data);
  }

  /** Backend expects PUT with body only (PersonaDto with id). */
  update(data: PersonaDto): Observable<PersonaDto> {
    return this.http.put<PersonaDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }

}
