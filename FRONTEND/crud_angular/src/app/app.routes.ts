import { Routes } from '@angular/router';
import { MantenimientoPersonaListComponent } from './pages/mantenimiento/mantenimiento-persona-list/mantenimiento-persona-list.component';
import { ContactoTipoListComponent } from './pages/mantenimiento/contacto-tipo-list/contacto-tipo-list.component';
import { CarreraListComponent } from './pages/mantenimiento/carrera-list/carrera-list.component';
import { EstudianteListComponent } from './pages/mantenimiento/estudiante-list/estudiante-list.component';

export const routes: Routes = [
    {
        path: '', component: MantenimientoPersonaListComponent
    },
    {
        path: 'contacto-tipos', component: ContactoTipoListComponent
    },
    {
        path: 'carreras', component: CarreraListComponent
    },
    {
        path: 'estudiantes', component: EstudianteListComponent
    }
];
