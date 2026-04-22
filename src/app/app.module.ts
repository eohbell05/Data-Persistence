import { NgModule, isDevMode } from '@angular/core'; // core Angular decorator + dev-mode helper
import { BrowserModule } from '@angular/platform-browser'; // enables browser rendering
import { RouteReuseStrategy } from '@angular/router'; // controls route reuse behaviour

import { IonicModule, IonicRouteStrategy } from '@ionic/angular'; // Ionic UI components + routing strategy
import { IonicStorageModule } from '@ionic/storage-angular'; // persistent key-value storage (IndexedDB/localStorage)
import { ServiceWorkerModule } from '@angular/service-worker'; // Angular service worker for PWA offline support

import { AppComponent } from './app.component'; // root component
import { AppRoutingModule } from './app-routing.module'; // top-level route definitions

@NgModule({
  declarations: [AppComponent], // declare the root component
  imports: [
    BrowserModule, // required for any browser-based Angular app
    IonicModule.forRoot(), // initialise Ionic with default configuration
    AppRoutingModule, // register top-level routes
    IonicStorageModule.forRoot(), // initialise Ionic Storage with default drivers
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(), // only activate service worker in production builds
      registrationStrategy: 'registerWhenStable:30000' // register once app is stable or after 30 s
    }),
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }], // use Ionic's page-aware route reuse
  bootstrap: [AppComponent], // launch the app with the root component
})
export class AppModule {}
