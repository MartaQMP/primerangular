import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { PrimerComponent } from './components/primercomponent/primer-component';
import { HooksAngular } from './components/hooksangular/hooksangular-component';
import { Deportes } from './components/deportes/deportes';
import { Formsbinding } from './components/formsbinding/formsbinding';
import { Sumarnumeros } from './components/sumarnumeros/sumarnumeros';
import { TablamultiplicarComponent } from './components/tablamultiplicar.component/tablamultiplicar.component';


@NgModule({
  declarations: [
    App,
    PrimerComponent,
    HooksAngular,
    Deportes,
    Formsbinding,
    Sumarnumeros,
    TablamultiplicarComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
