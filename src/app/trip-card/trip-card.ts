import { Component, input, inject } from '@angular/core';
import { TripService } from '../trip.service';
import { Trip } from '../trip.model';
import { Card } from '../card/card';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-trip-card',
  imports: [Card, UpperCasePipe],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.scss',
})
export class TripCard {
  trip = input.required<Trip>();
  selectedTripId = input.required<string>();

  private tripService = inject(TripService);

  get isSelected() {
    return this.trip().id === this.selectedTripId();
  }

  onSelectTrip() {
    this.tripService.selectedTripId.set(this.trip().id);
  }

  onDeleteTrip() {
    this.tripService.deleteTrip(this.trip().id);
  }
}
