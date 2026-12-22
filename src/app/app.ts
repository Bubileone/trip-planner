import { Component, signal, inject } from '@angular/core';
import { Header } from './header/header';
import { TripList } from './trip-list/trip-list';
import { TripDetails } from './trip-details/trip-details';
import { NewTrip } from './new-trip/new-trip';
import { NewTripData } from './new-trip.model';
import { TripService } from './trip.service';

@Component({
  selector: 'app-root',
  imports: [Header, TripList, TripDetails, NewTrip],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  appTitle = 'Trip Planner';
  startDate = '18 Sep 2026';
  endDate = '5 Oct 2026';
  imageUrl =
    'https://www.santeodoro.com/inc/scripts/crop.php?img=https://admin.abc.sm/img/gallery/upload/8482/img_lastminute_314510_1618998540.jpg&w=1200&h=767&o=0';

  isAddingTrip = signal(false);

  private tripService = inject(TripService);

  trips = this.tripService.getTrips();

  selectedTripId = this.tripService.selectedTripId;

  onStartAddTrip() {
    this.isAddingTrip.set(true);
  }

  onCancelAddTrip() {
    this.isAddingTrip.set(false);
  }

  onAddTrip(newTripData: NewTripData) {
    this.tripService.addTrip(newTripData);
    this.isAddingTrip.set(false);
  }
}
