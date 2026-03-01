/* tslint:disable:no-unused-variable */
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { of } from 'rxjs';

import { MantenimientoPersonaEditarComponent } from './mantenimiento-persona-editar.component';
import { PersonaService } from '../../../services/persona/persona.service';
import { EstudianteService } from '../../../services/estudiante/estudiante.service';

describe('MantenimientoPersonaEditarComponent', () => {
  let component: MantenimientoPersonaEditarComponent;
  let fixture: ComponentFixture<MantenimientoPersonaEditarComponent>;

  beforeEach(waitForAsync(() => {
    const personaServiceSpy = jasmine.createSpyObj('PersonaService', ['create', 'update']);
    personaServiceSpy.create.and.returnValue(of({}));
    personaServiceSpy.update.and.returnValue(of({}));

    const estudianteServiceSpy = jasmine.createSpyObj('EstudianteService', ['getByPersona']);
    estudianteServiceSpy.getByPersona.and.returnValue(of([]));

    TestBed.configureTestingModule({
      declarations: [ MantenimientoPersonaEditarComponent ],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: PersonaService, useValue: personaServiceSpy },
        { provide: EstudianteService, useValue: estudianteServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MantenimientoPersonaEditarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call create on save when creating a new persona', () => {
    const ps = TestBed.inject(PersonaService) as any;
    component.form.setValue({
      nombres: 'Juan',
      apellidoPaterno: 'Perez',
      apellidoMaterno: '',
      direccion: '',
      telefono: ''
    });

    component.onGuardar();
    expect(ps.create).toHaveBeenCalled();
  });

  it('should call update on save when editing existing persona', () => {
    const ps = TestBed.inject(PersonaService) as any;
    // set modo to editar and provide an existing persona
    (component as any).modo.set('editar');
    (component as any).persona.set({ id: 5, idTipoDocumento: 1, nombres: 'A', apellidoPaterno: 'B', apellidoMaterno: '', direccion: '', telefono: '', userCreate: 1, userUpdate: 0, dateCreated: null, dateUpdate: null });

    component.form.setValue({
      nombres: 'Juan',
      apellidoPaterno: 'Perez',
      apellidoMaterno: '',
      direccion: '',
      telefono: ''
    });

    component.onGuardar();
    expect(ps.update).toHaveBeenCalled();
  });
});
