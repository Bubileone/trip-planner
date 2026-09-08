import { Trip } from './trip.model';

export type NewTripData = Omit<Trip, 'id'>;
