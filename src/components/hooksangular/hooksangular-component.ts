import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'hooks-angular',
  standalone: false,
  template: `<h1>Hooks Angular</h1>`,
})
export class HooksAngular implements OnInit{
  constructor() {
    console.log('Constrctor: Primer metodo de inicio de Component');
  }

  ngOnInit(): void {
      console.log("Soy OnInit!!!, despues de constructor")
  }

  ngDoCheck(): void {
    console.log("NgCheck, cambiando algo en Render!!!")
  }
}
