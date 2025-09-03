import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DestinationsComponent } from './components/destinations/destinations.component';
import { RoutesComponent } from './components/routes/routes.component';
import { ItinerariesComponent } from './components/itineraries/itineraries.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'destinations', component: DestinationsComponent },
  { path: 'routes', component: RoutesComponent },
  { path: 'itineraries', component: ItinerariesComponent },
  { path: 'chatbot', component: ChatbotComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent }
];
