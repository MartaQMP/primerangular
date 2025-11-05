import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hooks-angular',
  standalone: false,
  templateUrl: "./hooksangular.html",
})
export class HooksAngular implements OnInit{
  public mensaje: string
  constructor() {
    console.log('Constrctor: Primer metodo de inicio de Component');
    this.mensaje = "Hoy es miercoles"
  }

  ngOnInit(): void {
      console.log("Soy OnInit!!!, despues de constructor")
  }

  ngDoCheck(): void {
    console.log("NgCheck, cambiando algo en Render!!!")
  }

  cambiarMensaje(): void {
    this.mensaje = "Y mañana jueves!!"
  }
}
