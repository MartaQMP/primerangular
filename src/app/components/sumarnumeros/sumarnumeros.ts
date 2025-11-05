import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-sumarnumeros',
  standalone: false,
  templateUrl: './sumarnumeros.html',
  styleUrl: './sumarnumeros.css',
})
export class Sumarnumeros {
  @ViewChild('cajaNumero1') cajaNumero1Ref!: ElementRef;
  @ViewChild('cajaNumero2') cajaNumero2Ref!: ElementRef;
  public suma: number;

  constructor() {
    this.suma = 0;
    //EN ANGULAR AUNQ SEAN REFERENCIAS TODAS LAS VARIABLES
    //DEBEN SER INSTANCIADAS
    // this.cajaNumero1Ref = new ElementRef(0);
    // this.cajaNumero2Ref = new ElementRef(0);
  }
  sumarNumeros(): void {
    let num1 = parseInt(this.cajaNumero1Ref.nativeElement.value);
    let num2 = parseInt(this.cajaNumero2Ref.nativeElement.value);
    this.suma = num1 + num2;
  }
}
