import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactoTipoListComponent } from './contacto-tipo-list.component';

describe('ContactoTipoListComponent', () => {
  let component: ContactoTipoListComponent;
  let fixture: ComponentFixture<ContactoTipoListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactoTipoListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactoTipoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});