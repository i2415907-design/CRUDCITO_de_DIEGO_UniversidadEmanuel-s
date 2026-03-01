import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { PersonaService } from '../../../services/persona/persona.service';
import { PersonaContactoService } from '../../../services/contacto/persona-contacto.service';
import { EstudianteService } from '../../../services/estudiante/estudiante.service';
import { ContactoTipoService } from '../../../services/contacto/contacto-tipo.service';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';
import { PersonaContactoDto } from '../../../models/contacto/PersonaContactoDto.model';
import { EstudianteDto } from '../../../models/estudiante/EstudianteDto.model';
import { ContactoTipoDto } from '../../../models/contacto/ContactoTipoDto.model';
import { MantenimientoPersonaEditarComponent } from '../mantenimiento-persona-editar/mantenimiento-persona-editar.component';

interface PersonaConRelaciones extends PersonaDto {
  contactos: (PersonaContactoDto & { tipoContacto?: ContactoTipoDto })[];
  estudiante?: EstudianteDto;
}

@Component({
  selector: 'app-mantenimiento-persona-list',
  imports: [MantenimientoPersonaEditarComponent],
  templateUrl: './mantenimiento-persona-list.component.html',
  styleUrls: ['./mantenimiento-persona-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MantenimientoPersonaListComponent implements OnInit {

  _personaService = inject(PersonaService);
  _personaContactoService = inject(PersonaContactoService);
  _estudianteService = inject(EstudianteService);
  _contactoTipoService = inject(ContactoTipoService);

  // personasBase: lista completa; personas: lista filtrada para la vista
  personasBase = signal<PersonaConRelaciones[]>([]);
  personas = signal<PersonaConRelaciones[]>([]);
  contactos = signal<PersonaContactoDto[]>([]);
  estudiantes = signal<EstudianteDto[]>([]);
  tiposContacto = signal<ContactoTipoDto[]>([]);
  
  mostrarModal = false;
  modoEdicion: 'crear' | 'editar' = 'crear';
  personaSeleccionada: PersonaDto | null = null;

  constructor() { }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    // Cargar personas
    this._personaService.getAll().subscribe({
      next: (personasData) => {
        const base = personasData.map(p => ({ ...p, contactos: [], estudiante: undefined }));
        this.personasBase.set(base);
        this.personas.set(base);
        this.cargarContactosYEstudiantesDeTodasLasPersonas(personasData);
      },
      error: (err) => { console.log("error personas", err); }
    });

    // Cargar tipos de contacto
    this._contactoTipoService.getAll().subscribe({
      next: (tiposData) => {
        this.tiposContacto.set(tiposData);
        this.actualizarRelacionesPersonas();
      },
      error: (err) => { console.log("error tipos contacto", err); }
    });
  }

  cargarContactosYEstudiantesDeTodasLasPersonas(personas: PersonaDto[]) {
    const contactosPromises: Observable<PersonaContactoDto[]>[] = personas.map(persona =>
      this._personaContactoService.getByPersona(persona.id)
    );

    const estudiantesPromises: Observable<EstudianteDto[]>[] = personas.map(persona =>
      this._estudianteService.getByPersona(persona.id)
    );

    // Cargar los contactos de todas las personas
    forkJoin(contactosPromises).subscribe({
      next: (contactosArrays: PersonaContactoDto[][]) => {
        const todosLosContactos = contactosArrays.flat();
        this.contactos.set(todosLosContactos);
        this.actualizarRelacionesPersonas();
      },
      error: (err) => { console.log("error cargando contactos", err); }
    });

    // Cargar los estudiantes de todas las personas
    forkJoin(estudiantesPromises).subscribe({
      next: (estudiantesArrays: EstudianteDto[][]) => {
        const todosLosEstudiantes = estudiantesArrays.flat();
        this.estudiantes.set(todosLosEstudiantes);
        this.actualizarRelacionesPersonas();
      },
      error: (err) => { console.log("error cargando estudiantes", err); }
    });
  }

  enriquecerPersonas(personasData: PersonaDto[]) {
    const personasEnriquecidas: PersonaConRelaciones[] = personasData.map(persona => ({
      ...persona,
      contactos: this.contactos()
        .filter(cont => cont.idPersona === persona.id)
        .map(cont => ({
          ...cont,
          tipoContacto: this.tiposContacto().find(t => t.id === cont.idContactoTipo)
        })),
      estudiante: this.estudiantes().find(est => est.idPersona === persona.id)
    }));
    this.personasBase.set(personasEnriquecidas);
    this.personas.set(personasEnriquecidas);
  }

  actualizarRelacionesPersonas() {
    if (this.personas().length > 0) {
      this.enriquecerPersonas(this.personas());
    }
  }

  aplicarFiltros(nombre: string, apellidoPaterno: string): void {
    const n = (nombre ?? '').trim().toLowerCase();
    const a = (apellidoPaterno ?? '').trim().toLowerCase();
    const base = this.personasBase();
    const filtradas = base.filter(p => {
      const nOk = !n || (p.nombres ?? '').toLowerCase().includes(n);
      const aOk = !a || (p.apellidoPaterno ?? '').toLowerCase().includes(a);
      return nOk && aOk;
    });
    this.personas.set(filtradas);
  }

  limpiarFiltros(inputNombre: HTMLInputElement, inputApellido: HTMLInputElement): void {
    inputNombre.value = '';
    inputApellido.value = '';
    this.personas.set(this.personasBase());
  }

  abrirAgregar(): void {
    this.modoEdicion = 'crear';
    this.personaSeleccionada = null;
    this.mostrarModal = true;
  }

  abrirEditar(persona: PersonaDto): void {
    this.modoEdicion = 'editar';
    this.personaSeleccionada = { ...persona };
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.personaSeleccionada = null;
  }

  onGuardado(): void {
    this.cerrarModal();
    this.cargarDatos();
  }

  eliminarPersona(persona: PersonaConRelaciones): void {
    const confirmado = window.confirm(
      `¿Está seguro de eliminar el registro de ${persona.nombres ?? ''} ${persona.apellidoPaterno ?? ''}?`
    );

    if (!confirmado) {
      return;
    }

    this._personaService.delete(persona.id).subscribe({
      next: () => {
        this.cargarDatos();
      },
      error: (err) => {
        console.log('ocurrio un error al eliminar', err);
      },
    });
  }


}
