import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { ContactoTipoService } from '../../../services/contacto/contacto-tipo.service';
import { PersonaContactoService } from '../../../services/contacto/persona-contacto.service';
import { PersonaService } from '../../../services/persona/persona.service';
import { ContactoTipoDto } from '../../../models/contacto/ContactoTipoDto.model';
import { PersonaContactoDto } from '../../../models/contacto/PersonaContactoDto.model';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';

interface ContactoTipoConContactos extends ContactoTipoDto {
  contactos: (PersonaContactoDto & { persona?: PersonaDto })[];
}

@Component({
  selector: 'app-contacto-tipo-list',
  templateUrl: './contacto-tipo-list.component.html',
  styleUrls: ['./contacto-tipo-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class ContactoTipoListComponent implements OnInit {

  private readonly _contactoTipoService = inject(ContactoTipoService);
  private readonly _personaContactoService = inject(PersonaContactoService);
  private readonly _personaService = inject(PersonaService);
  private readonly fb = inject(FormBuilder);

  contactoTipos = signal<ContactoTipoConContactos[]>([]);
  contactos = signal<PersonaContactoDto[]>([]);
  personas = signal<PersonaDto[]>([]);

  mostrarModal = false;
  modoEdicion: 'crear' | 'editar' = 'crear';
  tipoSeleccionado: ContactoTipoDto | null = null;
  guardando = false;

  form = this.fb.group({
    codigo: ['', [Validators.required]],
    descripcion: ['', [Validators.required]],
  });

  constructor() { }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    // Cargar tipos de contacto
    this._contactoTipoService.getAll().subscribe({
      next: (tiposData) => {
        this.enriquecerTiposContacto(tiposData);
      },
      error: (err) => { console.log("error tipos contacto", err); }
    });

    // Cargar personas y luego contactos de cada persona
    this._personaService.getAll().subscribe({
      next: (personasData) => {
        this.personas.set(personasData);
        this.cargarContactosDeTodasLasPersonas(personasData);
      },
      error: (err: unknown) => { console.log("error personas", err); }
    });
  }

  cargarContactosDeTodasLasPersonas(personas: PersonaDto[]) {
    const contactosPromises: Observable<PersonaContactoDto[]>[] = personas.map(persona =>
      this._personaContactoService.getByPersona(persona.id)
    );

    // Usar forkJoin para cargar todos los contactos en paralelo
    forkJoin(contactosPromises).subscribe({
      next: (contactosArrays: PersonaContactoDto[][]) => {
        const todosLosContactos = contactosArrays.flat();
        this.contactos.set(todosLosContactos);
        this.actualizarRelacionesTipos();
      },
      error: (err) => { console.log("error cargando contactos", err); }
    });
  }

  enriquecerTiposContacto(tiposData: ContactoTipoDto[]) {
    const tiposEnriquecidos: ContactoTipoConContactos[] = tiposData.map(tipo => ({
      ...tipo,
      contactos: this.contactos()
        .filter(cont => cont.idContactoTipo === tipo.id)
        .map(cont => ({
          ...cont,
          persona: this.personas().find(p => p.id === cont.idPersona)
        }))
    }));
    this.contactoTipos.set(tiposEnriquecidos);
  }

  actualizarRelacionesTipos() {
    if (this.contactoTipos().length > 0) {
      this.enriquecerTiposContacto(this.contactoTipos());
    }
  }

  abrirAgregar(): void {
    this.modoEdicion = 'crear';
    this.tipoSeleccionado = null;
    this.form.reset({ codigo: '', descripcion: '' });
    this.mostrarModal = true;
  }

  abrirEditar(tipo: ContactoTipoDto): void {
    this.modoEdicion = 'editar';
    this.tipoSeleccionado = { ...tipo };
    this.form.reset({ codigo: tipo.codigo, descripcion: tipo.descripcion });
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.tipoSeleccionado = null;
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.guardando) return;
    const v = this.form.getRawValue();
    const payload: ContactoTipoDto = {
      id: this.tipoSeleccionado?.id ?? 0,
      codigo: v.codigo ?? '',
      descripcion: v.descripcion ?? '',
      userCreate: this.tipoSeleccionado?.userCreate ?? 1,
      userUpdate: this.tipoSeleccionado?.userUpdate ?? undefined,
      dateCreated: this.tipoSeleccionado?.dateCreated ?? undefined,
      dateUpdate: this.tipoSeleccionado?.dateUpdate ?? undefined,
    };
    this.guardando = true;
    const req$ = this.modoEdicion === 'editar' && payload.id
      ? this._contactoTipoService.update(payload)
      : this._contactoTipoService.create({ id: 0, codigo: payload.codigo, descripcion: payload.descripcion, userCreate: 1 });
    req$.subscribe({
      next: () => {
        this.cerrarModal();
        this.cargarDatos();
      },
      error: (err) => { console.error(err); },
      complete: () => { this.guardando = false; },
    });
  }

  eliminarContactoTipo(tipo: ContactoTipoConContactos) {
    if (confirm('¿Estás seguro de eliminar este tipo de contacto?')) {
      this._contactoTipoService.delete(tipo.id).subscribe({
        next: () => this.cargarDatos(),
        error: (err) => console.error(err)
      });
    }
  }
}