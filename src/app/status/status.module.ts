import { NgModule } from '@angular/core'; // Angular module decorator
import { CommonModule } from '@angular/common'; // provides *ngIf, *ngFor and common pipes
import { FormsModule } from '@angular/forms'; // enables [(ngModel)] two-way binding
import { IonicModule } from '@ionic/angular'; // Ionic UI components (ion-button, ion-radio, etc.)

import { StatusPageRoutingModule } from './status-routing.module'; // routes for this feature module
import { StatusPage } from './status.page'; // the status selection component

@NgModule({
  imports: [
    CommonModule, // standard Angular directives
    FormsModule, // needed for ngModel on ion-radio-group
    IonicModule, // Ionic components used in the template
    StatusPageRoutingModule // child routing
  ],
  declarations: [StatusPage] // declare the StatusPage component in this module
})
export class StatusPageModule { }
