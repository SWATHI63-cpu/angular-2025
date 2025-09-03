import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-itineraries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './itineraries.component.html',
  styleUrls: ['./itineraries.component.css']
})
export class ItinerariesComponent {
  // ✅ Dynamic itineraries with "expanded" property
  itineraries = [
    {
      route: "Paris → London",
      expanded: false,
      days: [
        { day: 1, plan: "Visit Eiffel Tower 🗼 & Seine River Cruise" },
        { day: 2, plan: "Explore Louvre Museum 🎨" },
        { day: 3, plan: "Travel to London by Eurostar 🚄" }
      ]
    },
    {
      route: "London → New York",
      expanded: false,
      days: [
        { day: 1, plan: "Big Ben & London Eye 🎡" },
        { day: 2, plan: "Flight to New York ✈️" },
        { day: 3, plan: "Times Square & Central Park 🌆" }
      ]
    },
    {
      route: "Tokyo → Kyoto",
      expanded: false,
      days: [
        { day: 1, plan: "Tokyo Skytree & Asakusa Shrine 🏯" },
        { day: 2, plan: "Shinkansen Bullet Train 🚅" },
        { day: 3, plan: "Traditional tea ceremony 🍵" }
      ]
    },
    {
      route: "Rome → Venice",
      expanded: false,
      days: [
        { day: 1, plan: "Colosseum & Roman Forum 🏛️" },
        { day: 2, plan: "Vatican City & Sistine Chapel 🎨" },
        { day: 3, plan: "Gondola ride in Venice 🚤" }
      ]
    },
    {
      route: "Sydney → Melbourne",
      expanded: false,
      days: [
        { day: 1, plan: "Sydney Opera House 🎶 & Harbour Bridge 🌉" },
        { day: 2, plan: "Bondi Beach 🏖️" },
        { day: 3, plan: "Drive to Melbourne & Great Ocean Road 🌊" }
      ]
    }
  ];
}
