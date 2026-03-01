import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ContactoTipoDto } from '../../models/contacto/ContactoTipoDto.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactoTipoService {

  http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/api/ContactoTipo`;

  constructor() { }

  getAll(): Observable<ContactoTipoDto[]> {
    return this.http.get<ContactoTipoDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<ContactoTipoDto> {
    return this.http.get<ContactoTipoDto>(`${this.apiUrl}/${id}`);
  }

  create(data: ContactoTipoDto): Observable<ContactoTipoDto> {
    return this.http.post<ContactoTipoDto>(this.apiUrl, data);
  }

  update(data: ContactoTipoDto): Observable<ContactoTipoDto> {
    return this.http.put<ContactoTipoDto>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}