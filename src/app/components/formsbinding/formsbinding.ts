import { Component } from '@angular/core';

@Component({
  selector: 'app-formsbinding',
  standalone: false,
  templateUrl: './formsbinding.html',
  styleUrl: './formsbinding.css',
})
export class Formsbinding {
  public usuario: any;
  public mensaje: string;
  constructor() {
    this.usuario = {
      nombre: '',
      apellidos: '',
      edad: 0,
    };
    this.mensaje = '';
  }
  recibirDatos() {
    this.mensaje = 'Datos recibidos';
  }
}
