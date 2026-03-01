import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { EstudianteService } from '../../../services/estudiante/estudiante.service';
import { PersonaService } from '../../../services/persona/persona.service';
import { CarreraService } from '../../../services/carrera/carrera.service';
import { EstudianteDto } from '../../../models/estudiante/EstudianteDto.model';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';
import { CarreraDto } from '../../../models/carrera/CarreraDto.model';

interface EstudianteConRelaciones extends EstudianteDto {
  persona?: PersonaDto;
  carrera?: CarreraDto;
}

@Component({
  selector: 'app-estudiante-list',
  templateUrl: './estudiante-list.component.html',
  styleUrls: ['./estudiante-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class EstudianteListComponent implements OnInit {

  private readonly _estudianteService = inject(EstudianteService);
  private readonly _personaService = inject(PersonaService);
  private readonly _carreraService = inject(CarreraService);
  private readonly fb = inject(FormBuilder);

  estudiantes = signal<EstudianteConRelaciones[]>([]);
  personas = signal<PersonaDto[]>([]);
  carreras = signal<CarreraDto[]>([]);

  mostrarModal = false;
  modoEdicion: 'crear' | 'editar' = 'crear';
  estudianteSeleccionado: EstudianteDto | null = null;
  guardando = false;

  form = this.fb.group({
    idPersona: [0, [Validators.required, Validators.min(1)]],
    idCarrera: [0, [Validators.required, Validators.min(1)]],
    matricula: [''],
  });

  constructor() { }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    // Cargar personas y carreras para las relaciones
    this._personaService.getAll().subscribe({
      next: (personasData: PersonaDto[]) => {
        this.personas.set(personasData);
        this.cargarEstudiantesDeTodasLasPersonas(personasData);
      },
      error: (err: unknown) => { console.log("error personas", err); }
    });

    this._carreraService.getAll().subscribe({
      next: (carrerasData: CarreraDto[]) => {
        this.carreras.set(carrerasData);
        this.actualizarRelacionesEstudiantes();
      },
      error: (err: unknown) => { console.log("error carreras", err); }
    });
  }

  cargarEstudiantesDeTodasLasPersonas(personas: PersonaDto[]) {
    const estudiantesPromises: Observable<EstudianteDto[]>[] = personas.map(persona =>
      this._estudianteService.getByPersona(persona.id)
    );

    // Usar forkJoin para cargar todos los estudiantes en paralelo
    forkJoin(estudiantesPromises).subscribe({
      next: (estudiantesArrays: EstudianteDto[][]) => {
        const todosLosEstudiantes = estudiantesArrays.flat();
        this.enriquecerEstudiantes(todosLosEstudiantes);
      },
      error: (err) => { console.log("error cargando estudiantes", err); }
    });
  }

  enriquecerEstudiantes(estudiantesData: EstudianteDto[]) {
    const estudiantesEnriquecidos: EstudianteConRelaciones[] = estudiantesData.map(est => ({
      ...est,
      persona: this.personas().find(p => p.id === est.idPersona),
      carrera: this.carreras().find(c => c.id === est.idCarrera)
    }));
    this.estudiantes.set(estudiantesEnriquecidos);
  }

  actualizarRelacionesEstudiantes() {
    if (this.estudiantes().length > 0) {
      this.enriquecerEstudiantes(this.estudiantes());
    }
  }

  abrirAgregar(): void {
    this.modoEdicion = 'crear';
    this.estudianteSeleccionado = null;
    this.form.reset({ idPersona: 0, idCarrera: 0, matricula: '' });
    this.mostrarModal = true;
  }

  abrirEditar(estudiante: EstudianteDto): void {
    this.modoEdicion = 'editar';
    this.estudianteSeleccionado = { ...estudiante };
    this.form.reset({
      idPersona: estudiante.idPersona,
      idCarrera: estudiante.idCarrera,
      matricula: estudiante.matricula ?? '',
    });
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.estudianteSeleccionado = null;
  }

  guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.guardando) return;
    const v = this.form.getRawValue();
    const idPersona = Number(v.idPersona);
    const idCarrera = Number(v.idCarrera);
    if (idPersona < 1 || idCarrera < 1) return;
    const payload: EstudianteDto = {
      id: this.estudianteSeleccionado?.id ?? 0,
      idPersona,
      idCarrera,
      matricula: (v.matricula ?? '').trim() || '',
      userCreate: this.estudianteSeleccionado?.userCreate ?? 1,
      userUpdate: this.estudianteSeleccionado?.userUpdate ?? undefined,
      dateCreated: this.estudianteSeleccionado?.dateCreated ?? undefined,
      dateUpdate: this.estudianteSeleccionado?.dateUpdate ?? undefined,
    };
    this.guardando = true;
    const req$ = this.modoEdicion === 'editar' && payload.id
      ? this._estudianteService.update(payload)
      : this._estudianteService.create({ ...payload, id: 0, userCreate: 1 });
    req$.subscribe({
      next: () => {
        this.cerrarModal();
        this.cargarDatos();
      },
      error: (err: unknown) => console.error(err),
      complete: () => { this.guardando = false; },
    });
  }

  eliminarEstudiante(estudiante: EstudianteConRelaciones) {
    if (confirm('¿Estás seguro de eliminar este estudiante?')) {
      this._estudianteService.delete(estudiante.id).subscribe({
        next: () => this.cargarDatos(),
        error: (err: unknown) => console.error(err)
      });
    }
  }
}