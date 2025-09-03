import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app/app.component';
import { HomeComponent } from './app/components/home/home.component';
import { LoginComponent } from './app/pages/login/login.component';
import { DestinationsComponent } from './app/components/destinations/destinations.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', component: HomeComponent },
      { path: 'login', component: LoginComponent },
      { path: 'destinations', component: DestinationsComponent },
      { path: '**', redirectTo: '' }
    ])
  ]
});
