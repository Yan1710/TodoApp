import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideRemoteConfig, getRemoteConfig } from '@angular/fire/remote-config';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideFirebaseApp(() =>
  initializeApp({
    apiKey: "AIzaSyBn3D8K3pYqb2LRrItFodlhYyI9tfWu9mw",
    authDomain: "todo-app-2345e.firebaseapp.com",
    projectId: "todo-app-2345e",
    storageBucket: "todo-app-2345e.firebasestorage.app",
    messagingSenderId: "822449396796",
    appId: "1:822449396796:web:751cab03413c3e2614b739",
    measurementId: "G-YGV87EKCJJ"
  })
),
    provideRemoteConfig(() => getRemoteConfig())
  ],
});
