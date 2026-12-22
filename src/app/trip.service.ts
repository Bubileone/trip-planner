import { Injectable, signal } from '@angular/core';

import { Trip } from './trip.model';
import { NewTripData } from './new-trip.model';

@Injectable({
  providedIn: 'root',
})
export class TripService {
  private trips = signal<Trip[]>([
    {
      id: 't1',
      selectedTripName: 'Italy Honeymoon 2026',
      destination: 'Sardinia',
      country: 'Italy',
    },
    {
      id: 't2',
      selectedTripName: 'Rome City Break',
      destination: 'Rome',
      country: 'Italy',
    },
    {
      id: 't3',
      selectedTripName: 'Crete Summer Trip',
      destination: 'Crete',
      country: 'Greece',
    },
  ]);

  constructor() {
    const storedTrips = localStorage.getItem('trips');

    if (storedTrips) {
      const parsedTrips: Trip[] = JSON.parse(storedTrips);

      this.trips.set(parsedTrips);
    }
  }

  selectedTripId = signal('');

  selectTrip(selectedTripId: string) {
    this.selectedTripId.set(selectedTripId);
  }

  deleteTrip(id: string) {
    this.trips.set(this.trips().filter((trip) => trip.id !== id));
    if (this.selectedTripId() === id) {
      this.selectedTripId.set('');
    }
    this.saveTrips();
  }

  addTrip(newTripData: NewTripData) {
    const newTrip: Trip = {
      id: `t${Date.now()}`,
      selectedTripName: newTripData.selectedTripName,
      destination: newTripData.destination,
      country: newTripData.country,
    };

    this.trips.set([...this.trips(), newTrip]);
    this.saveTrips();
  }

  getTrips() {
    return this.trips;
  }

  private saveTrips() {
    localStorage.setItem('trips', JSON.stringify(this.trips()));
  }
}
