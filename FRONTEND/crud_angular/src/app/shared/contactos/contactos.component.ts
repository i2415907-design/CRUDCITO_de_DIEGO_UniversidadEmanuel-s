import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PersonaContactoService } from '../../services/contacto/persona-contacto.service';
import { ContactoTipoService } from '../../services/contacto/contacto-tipo.service';
import { PersonaContactoDto } from '../../models/contacto/PersonaContactoDto.model';
import { ContactoTipoDto } from '../../models/contacto/ContactoTipoDto.model';

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contactos.component.html',
  styleUrls: ['./contactos.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactosComponent {
  personaId = input<number | null>(null);
  private readonly personaContactoService = inject(PersonaContactoService);
  private readonly contactoTipoService = inject(ContactoTipoService);
  fb = inject(FormBuilder);

  contactoForm = this.fb.group({
    id: [0],
    idContactoTipo: [0, [Validators.required]],
    valor: ['', [Validators.required]]
  });

  contactos = signal<PersonaContactoDto[]>([]);
  contactoTipos = signal<ContactoTipoDto[]>([]);

  constructor() {
    // reactively load when personaId changes
    effect(() => {
      const id = this.personaId();
      if (id) this.loadContactos(id as number);
      else this.contactos.set([]);
    });

    // load tipos once
    this.contactoTipoService.getAll().subscribe({ next: (d) => this.contactoTipos.set(d) });
  }

  private loadContactos(idPersona: number) {
    this.personaContactoService.getByPersona(idPersona).subscribe({ next: (d: PersonaContactoDto[]) => this.contactos.set(d) });
  }

  getTipoDesc(id: number) {
    return this.contactoTipos().find(t => t.id === id)?.descripcion || 'Tipo';
  }

  save() {
    const pid = this.personaId();
    if (this.contactoForm.invalid || pid == null) return;
    const v = this.contactoForm.getRawValue();
    const payload: PersonaContactoDto = {
      id: (v.id as number) ?? 0,
      idPersona: pid,
      idContactoTipo: (v.idContactoTipo as number) ?? 0,
      valor: (v.valor as string) ?? '',
      userCreate: 1
    };

    const req$ = payload.id && payload.id > 0 ? this.personaContactoService.update(payload) : this.personaContactoService.create(payload);
    req$.subscribe({ next: () => { if (this.personaId()) this.loadContactos(this.personaId()!); this.contactoForm.reset({ id:0, idContactoTipo:0, valor: '' }) } });
  }

  edit(c: PersonaContactoDto) {
    this.contactoForm.setValue({
      id: c.id,
      idContactoTipo: c.idContactoTipo,
      valor: c.valor ?? ''
    });
  }
  remove(id: number) { if (!confirm('¿Eliminar contacto?')) return; this.personaContactoService.delete(id).subscribe({ next: () => { if (this.personaId()) this.loadContactos(this.personaId()!) } }); }
}
