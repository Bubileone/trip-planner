import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTripData } from '../new-trip.model';
@Component({
  selector: 'app-new-trip',
  imports: [FormsModule],
  templateUrl: './new-trip.html',
  styleUrl: './new-trip.scss',
})
export class NewTrip {
  cancel = output<void>();
  add = output<NewTripData>();

  onCancel() {
    this.cancel.emit();
  }

  enteredTripName = signal('');
  enteredDestination = signal('');
  enteredCountry = signal('');

  onSubmit() {
    this.add.emit({
      selectedTripName: this.enteredTripName(),
      destination: this.enteredDestination(),
      country: this.enteredCountry(),
    });
  }
}
