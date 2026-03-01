import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  OnInit,
  output,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactosComponent } from '../../../shared/contactos/contactos.component';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';
import { PersonaService } from '../../../services/persona/persona.service';
import { ContactoTipoService } from '../../../services/contacto/contacto-tipo.service';
import { PersonaContactoService } from '../../../services/contacto/persona-contacto.service';
import { ContactoTipoDto } from '../../../models/contacto/ContactoTipoDto.model';
import { PersonaContactoDto } from '../../../models/contacto/PersonaContactoDto.model';
import { EstudianteService } from '../../../services/estudiante/estudiante.service';
import { EstudianteDto } from '../../../models/estudiante/EstudianteDto.model';

@Component({
  selector: 'app-mantenimiento-persona-editar',
  imports: [ReactiveFormsModule, ContactosComponent],
  templateUrl: './mantenimiento-persona-editar.component.html',
  styleUrls: ['./mantenimiento-persona-editar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MantenimientoPersonaEditarComponent implements OnInit {
  
  //DECLARANDO VARIABLES DE ENTRADA QUE PROVIENE DEL COMPONENTE PADRE (MANTENIMIENTO-PERSONA-LIST)
  // PARA SABER SI SE ESTA CREANDO O EDITANDO UNA PERSONA
  persona = input<PersonaDto | null>(null);
  modo = input<'crear' | 'editar'>('crear');

  //DECLARANDO VARIABLES DE SALIDA QUE PROVIENE DEL COMPONENTE PADRE (MANTENIMIENTO-PERSONA-LIST)
  cancelado = output<void>();
  guardado = output<void>();

  //INYECTACMOS EL SERVICIO DE PERSONA SERVICES
  private readonly personaService = inject(PersonaService);
  // contact handling moved to shared component
  private readonly estudianteService = inject(EstudianteService);
  //INYECTAMOS EL FORM BUILDER PARA CONSTRUIR EL FORMULARIO REACTIVO
  private readonly formBuilder = inject(FormBuilder);

  estudiante = signal<EstudianteDto | null>(null);

  //INICIAMOS LA CONSTRUCCIÓN DEL FORMULARIO REACTIVO CON LOS CAMPOS CORRESPONDIENTES A LA ENTIDAD PERSONA
  readonly form = this.formBuilder.group({
    nombres: ['', [Validators.required]],
    apellidoPaterno: ['', [Validators.required]],
    apellidoMaterno: [''],
    direccion: [''],
    telefono: [''],
  });

  cargando = false;

  ngOnInit() {
    // load estudiante when persona changes
    effect(() => {
      const p = this.persona();
      if (p?.id) {
        this.loadEstudianteByPersona(p.id);
      } else {
        this.estudiante.set(null);
      }
    });
  }

  loadEstudianteByPersona(idPersona: number) {
    this.estudianteService.getByPersona(idPersona).subscribe({
      next: (arr) => this.estudiante.set(arr.length ? arr[0] : null),
      error: (err) => console.error('Error loading estudiante', err)
    });
  }
  // UN EFECTO CUANDO LA PROPIEDAD persona CAMBIA, PARA ACTUALIZAR LOS VALORES 
  // DEL FORMULARIO CON LOS DATOS DE LA PERSONA SELECCIONADA
  constructor() {
    effect(() => {
      const persona = this.persona();

      this.form.reset({
        nombres: persona?.nombres ?? '',
        apellidoPaterno: persona?.apellidoPaterno ?? '',
        apellidoMaterno: persona?.apellidoMaterno ?? '',
        direccion: persona?.direccion ?? '',
        telefono: persona?.telefono ?? '',
      });
    });
  }

  onCancelar(): void {
    this.cancelado.emit();
  }

  onGuardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.cargando) {
      return;
    }

    this.cargando = true;

    const valores = this.form.getRawValue();
    const actual = this.persona();
    const nowIso = new Date().toISOString();

    const payload: PersonaDto = {
      id: actual?.id ?? 0,
      idTipoDocumento: actual?.idTipoDocumento ?? 1,
      nombres: valores.nombres,
      apellidoPaterno: valores.apellidoPaterno,
      apellidoMaterno: valores.apellidoMaterno,
      direccion: valores.direccion,
      telefono: valores.telefono,
      userCreate: actual?.userCreate ?? 0,
      userUpdate: actual?.userUpdate ?? 0,
      dateCreated: nowIso,
      dateUpdate: nowIso
    };

    const request$ = this.modo() === 'editar' && payload.id > 0
      ? this.personaService.update(payload)
      : this.personaService.create(payload);

    request$.subscribe({
      next: () => {
        this.guardado.emit();
      },
      error: (error) => {
        console.error('Error al guardar persona', error);
        this.cargando = false;
      },
      complete: () => {
        this.cargando = false;
      },
    });
  }
}
