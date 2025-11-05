import { Component } from '@angular/core';

@Component({
  selector: 'app-deportes',
  standalone: false,
  templateUrl: './deportes.html',
  styleUrl: './deportes.css',
})
export class Deportes {
  public deportes: Array<string>;
  public numeros: Array<number>;
  constructor() {
    this.deportes = ['Futbol', 'Baloncesto', 'Formula 1'];
    this.numeros = [1, 2, 3, 4, 5];
  }
}
