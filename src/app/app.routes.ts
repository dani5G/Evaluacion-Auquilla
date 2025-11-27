import { Routes } from '@angular/router';
import { Usuarios } from './pages/usuarios/usuarios';
import { Tarjeta } from './pages/tarjeta/tarjeta';


export const routes: Routes = [
    { path: '', redirectTo: 'usuarios', pathMatch: 'full' },
    { path: 'usuarios', component: Usuarios },
    { path: 'tarjeta', component: Tarjeta },

];


