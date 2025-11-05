import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-tablamultiplicar-component',
  standalone: false,
  templateUrl: './tablamultiplicar.component.html',
  styleUrl: './tablamultiplicar.component.css',
})
export class TablamultiplicarComponent {
  @ViewChild('cajaNumero') cajaNumeroRef!: ElementRef;
  public resultados: Array<number>;
  public multiplicador: Number;
  constructor() {
    this.multiplicador = 0;
    this.resultados = [];
  }

  hacerMultiplicacion() {
    this.resultados = [];
    let numero = parseInt(this.cajaNumeroRef.nativeElement.value);
    this.multiplicador = numero;
    for (let i = 1; i <= 10; i++) {
      this.resultados.push(i * numero);
    }
  }
}
