import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GestioinUsuarios } from '../../services/gestioin-usuarios';
import { Router } from '@angular/router';


@Component({
  selector: 'app-usuarios',
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss',
})
export class Usuarios {

  cantidad = 0;          
  usuarios: any[] = [];  

  constructor(
    private gestioinUsuarios: GestioinUsuarios,
    private router: Router) {}

  cargarUsuarios() {
    if (!this.cantidad || this.cantidad <= 0) return;

    this.gestioinUsuarios.obtenerUsuarios(this.cantidad).subscribe((resp) => {
      this.usuarios = resp.results; 
      console.log(this.usuarios);
    });

    

  }

}
