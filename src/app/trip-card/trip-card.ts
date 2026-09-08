import { Component, input, output } from '@angular/core';
import { Trip } from '../trip.model';

@Component({
  selector: 'app-trip-card',
  imports: [],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.scss',
})
export class TripCard {
  trip = input.required<Trip>();
  selectedTripId = input.required<string>();

  select = output<string>();
  delete = output<string>();

  get isSelected() {
    return this.trip().id === this.selectedTripId();
  }

  onSelectTrip() {
    this.select.emit(this.trip().id);
  }

  onDeleteTrip() {
    this.delete.emit(this.trip().id);
  }
}
