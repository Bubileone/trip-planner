import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { TripList } from './trip-list/trip-list';
import { Trip } from './trip.model';
import { TripDetails } from './trip-details/trip-details';
import { NewTrip } from './new-trip/new-trip';
import { NewTripData } from './new-trip.model';

@Component({
  selector: 'app-root',
  imports: [Header, TripList, TripDetails, NewTrip],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  trips: Trip[] = [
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
  ];

  appTitle = 'Trip Planner';
  startDate = '18 Sep 2026';
  endDate = '5 Oct 2026';
  imageUrl =
    'https://www.santeodoro.com/inc/scripts/crop.php?img=https://admin.abc.sm/img/gallery/upload/8482/img_lastminute_314510_1618998540.jpg&w=1200&h=767&o=0';

  selectedTripId = signal('');
  isAddingTrip = signal(false);

  onSelectTrip(selectedTripId: string) {
    this.selectedTripId.set(selectedTripId);
  }

  onDeleteTrip(deletedTripId: string) {
    this.trips = this.trips.filter((trip) => trip.id !== deletedTripId);
    if (this.selectedTripId() === deletedTripId) {
      this.selectedTripId.set('');
    }
  }

  onStartAddTrip() {
    this.isAddingTrip.set(true);
  }

  onCancelAddTrip() {
    this.isAddingTrip.set(false);
  }

  onAddTrip(newTripData: NewTripData) {
    const newTrip: Trip = {
      id: `t${Date.now()}`,
      selectedTripName: newTripData.selectedTripName,
      destination: newTripData.destination,
      country: newTripData.country,
    };

    this.trips = [...this.trips, newTrip];

    this.isAddingTrip.set(false);
  }
}
