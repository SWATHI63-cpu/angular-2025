import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-routes',
  standalone: true,          // standalone component
  imports: [CommonModule],   // ✅ so *ngFor, *ngIf work
  templateUrl: './routes.component.html',
  styleUrls: ['./routes.component.css']
})
export class RoutesComponent {
  // ✅ Dynamic array of travel routes
  routes = [
    { from: 'Paris', to: 'London', time: '2h 30m', transport: '🚄', desc: 'Romance meets royalty' },
    { from: 'London', to: 'New York', time: '7h 45m', transport: '✈️', desc: 'Big Ben to Times Square' },
    { from: 'New York', to: 'Los Angeles', time: '6h', transport: '🚗', desc: 'East to West vibes' },
    { from: 'Tokyo', to: 'Kyoto', time: '2h 20m', transport: '🚅', desc: 'Modern meets tradition' },
    { from: 'Sydney', to: 'Melbourne', time: '1h 30m', transport: '🚌', desc: 'Opera House to art alleys' },
    { from: 'Dubai', to: 'Abu Dhabi', time: '1h 20m', transport: '🚐', desc: 'Luxury to heritage' },
    { from: 'Rome', to: 'Venice', time: '3h 45m', transport: '🚂', desc: 'History to floating city' }
  ];
}
