import { NgModule } from '@angular/core'; // Angular module decorator
import { Routes, RouterModule } from '@angular/router'; // routing utilities

import { StatusPage } from './status.page'; // the status selection component

// single route: '' matches the lazy-loaded '/status' segment defined in app-routing
const routes: Routes = [
  {
    path: '', // matches when the status module is loaded
    component: StatusPage // render the StatusPage component
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)], // register as child routes (not root)
  exports: [RouterModule] // export so StatusModule can use router directives
})
export class StatusPageRoutingModule { }
