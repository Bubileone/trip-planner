import { Component, input } from '@angular/core';
import { Trip } from '../trip.model';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-list',
  imports: [TripCard],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.scss',
})
export class TripList {
  trips = input.required<Trip[]>();
  selectedTripId = input.required<string>();
}
