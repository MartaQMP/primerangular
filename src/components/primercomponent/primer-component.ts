import { Component } from '@angular/core';

//UN COMPONENT EBE TENER SIEMPRE LA DECLARACION DE SU CONTENIDO
@Component({
  //DEBEMOS DECLARAR EL NOMBRE DEL COMPONENT
  //MEDIANTE SU SELECTOR EN html
  //EN ANGULAR LOS SELECTORES LLEVAN GUION
  selector: 'primer-component',
  standalone: false,
  //POR AHORA NO VOY A TENER html SEPARADO, PODEMOS
  //INCLUIRLO DENTRO DEL PROPIO COMPONENT
  templateUrl: './primer-component.html',
  styleUrls: ['./primer-component.css'],
})

//CADA COMPONENT SIEMPRE DEBE TENER UNA CLASE ASOCIADA EN SU TS
//DICHO NOMBRE DE CLASE SI LLEVA MAYUSUCLAS Y SE DECLARA DENTRO DE aa-module.ts
export class PrimerComponent {
  //AQUI ES DONDE SE DECLARAN LAS VARIABLES
  //DICHAS VARIABLES DEBEN TENER UN TIPADO SIEMPRE (ts)
  public titulo: string;
  public descripcion: string;
  public year: number;

  //EN ANGULAR, AL IGUAL Q EN REACT, TENEMOS UN CONSTRUCTOR
  //EN DICHO COSTRUCTOR SERA DONDE INICIALIZAREMOS LOS ELEMENTOS
  constructor() {
    //PARA ACCEDER A OBJETOS DE LA CLASE SE USA this
    this.titulo = 'Hoy es martes';
    this.descripcion = 'Hoy gana el Madrid';
    this.year = 2025;
  }
}
