import { NgModule } from '@angular/core'; // Angular module decorator
import { PreloadAllModules, RouterModule, Routes } from '@angular/router'; // router utilities

// define top-level routes for the app
const routes: Routes = [
  {
    path: 'home', // default page route
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule) // lazy-load home module
  },
  {
    path: 'status', // route for the status selection page
    loadChildren: () => import('./status/status.module').then(m => m.StatusPageModule) // lazy-load status module
  },
  {
    path: '', // empty path redirects to home
    redirectTo: 'home',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }) // preload all lazy modules in background
  ],
  exports: [RouterModule] // export so other modules can use router directives
})
export class AppRoutingModule { }
