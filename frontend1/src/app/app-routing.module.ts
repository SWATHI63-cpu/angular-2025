import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DestinationsComponent } from './components/destinations/destinations.component';
import { RoutesComponent } from './components/routes/routes.component'; // ✅ Import this

const routes: Routes = [
  { path: '', component: HomeComponent },          // default route
  { path: 'login', component: LoginComponent },    // login page
  { path: 'dashboard', component: DashboardComponent }, // after login
  { path: 'destinations', component: DestinationsComponent }, // ✅ missing comma fixed
  { path: 'routes', component: RoutesComponent }   // ✅ now works
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
