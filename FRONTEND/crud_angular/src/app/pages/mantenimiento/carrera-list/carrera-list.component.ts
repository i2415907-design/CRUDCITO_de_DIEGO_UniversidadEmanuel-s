import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { CarreraService } from '../../../services/carrera/carrera.service';
import { EstudianteService } from '../../../services/estudiante/estudiante.service';
import { PersonaService } from '../../../services/persona/persona.service';
import { CarreraDto } from '../../../models/carrera/CarreraDto.model';
import { EstudianteDto } from '../../../models/estudiante/EstudianteDto.model';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';

interface CarreraConEstudiantes extends CarreraDto {
  estudiantes: (EstudianteDto & { persona?: PersonaDto })[];
}

@Component({
  selector: 'app-carrera-list',
  templateUrl: './carrera-list.component.html',
  styleUrls: ['./carrera-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class CarreraListComponent implements OnInit {

  private readonly _carreraService = inject(CarreraService);
  private readonly _estudianteService = inject(EstudianteService);
  private readonly _personaService = inject(PersonaService);
  private readonly fb = inject(FormBuilder);

  carreras = signal<CarreraConEstudiantes[]>([]);
  estudiantes = signal<EstudianteDto[]>([]);
  personas = signal<PersonaDto[]>([]);

  mostrarModal = false;
  modoEdicion: 'crear' | 'editar' = 'crear';
  carreraSeleccionada: CarreraDto | null = null;
  guardando = false;

  form = this.fb.group({
    codigo: ['', [Validators.required]],
    nombre: ['', [Validators.required]],
    descripcion: [''],
  });

  constructor() { }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this._carreraService.getAll().subscribe({
      next: (carrerasData) => {
        this.carreras.set(carrerasData.map(c => ({ ...c, estudiantes: [] })));
        this.actualizarRelacionesCarreras();
      },
      error: (err) => { console.error('error carreras', err); }
    });

    this._personaService.getAll().subscribe({
      next: (personasData) => {
        this.personas.set(personasData);
        this.cargarEstudiantesPorPersonas(personasData);
      },
      error: (err) => { console.error('error personas', err); }
    });
  }

  private cargarEstudiantesPorPersonas(personas: PersonaDto[]) {
    if (personas.length === 0) {
      this.estudiantes.set([]);
      this.actualizarRelacionesCarreras();
      return;
    }
    const requests = personas.map(p => this._estudianteService.getByPersona(p.id));
    forkJoin(requests).subscribe({
      next: (results) => {
        this.estudiantes.set(results.flat());
        this.actualizarRelacionesCarreras();
      },
      error: (err) => { console.error('error estudiantes', err); }
    });
  }

  enriquecerCarreras(carrerasData: CarreraDto[]) {
    const carrerasEnriquecidas: CarreraConEstudiantes[] = carrerasData.map(carrera => ({
      ...carrera,
      estudiantes: this.estudiantes()
        .filter(est => est.idCarrera === carrera.id)
        .map(est => ({
          ...est,
          persona: this.personas().find(p => p.id === est.idPersona)
        }))
    }));
    this.carreras.set(carrerasEnriquecidas);
  }

  actualizarRelacionesCarreras() {
    if (this.carreras().length > 0) {
      this.enriquecerCarreras(this.carreras());
    }
  }

  abrirAgregar(): void {
    this.modoEdicion = 'crear';
    this.carreraSeleccionada = null;
    this.form.reset({ codigo: '', nombre: '', descripcion: '' });
    this.mostrarModal = true;
  }

  abrirEditar(carrera: CarreraDto): void {
    this.modoEdicion = 'editar';
    this.carreraSeleccionada = { ...carrera };
    this.form.reset({
      codigo: carrera.codigo,
      nombre: carrera.nombre,
      descripcion: carrera.descripcion ?? '',
    });
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.carreraSeleccionada = null;
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.guardando) return;
    const v = this.form.getRawValue();
    const payload: CarreraDto = {
      id: this.carreraSeleccionada?.id ?? 0,
      codigo: v.codigo ?? '',
      nombre: v.nombre ?? '',
      descripcion: v.descripcion || null,
      userCreate: this.carreraSeleccionada?.userCreate ?? 1,
      userUpdate: this.carreraSeleccionada?.userUpdate ?? undefined,
      dateCreated: this.carreraSeleccionada?.dateCreated ?? undefined,
      dateUpdate: this.carreraSeleccionada?.dateUpdate ?? undefined,
    };
    this.guardando = true;
    const req$ = this.modoEdicion === 'editar' && payload.id
      ? this._carreraService.update(payload)
      : this._carreraService.create({ id: 0, codigo: payload.codigo, nombre: payload.nombre, descripcion: payload.descripcion ?? '', userCreate: 1 });
    req$.subscribe({
      next: () => {
        this.cerrarModal();
        this.cargarDatos();
      },
      error: (err) => console.error(err),
      complete: () => { this.guardando = false; },
    });
  }

  eliminarCarrera(carrera: CarreraConEstudiantes) {
    if (confirm('¿Estás seguro de eliminar esta carrera?')) {
      this._carreraService.delete(carrera.id).subscribe({
        next: () => this.cargarDatos(),
        error: (err) => console.error(err)
      });
    }
  }
}