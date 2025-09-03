/*import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // 👈 Needed for <router-outlet>
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // 👈 include RouterOutlet here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'travel-plan';
}*/
// app.component.ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,          // must be standalone
  imports: [RouterModule],   // <-- this allows routerLink to work
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent { }
