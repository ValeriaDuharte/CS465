import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListingComponent implements OnInit {

  trips: Trip[] = [];
  message = '';

  constructor(
  private tripData: TripData,
  private router: Router
) {}

ngOnInit(): void {
  this.getStuff();
}

public addTrip(): void {
  this.router.navigate(['add-trip']);
}

private getStuff(): void {
  this.tripData.getTrips().subscribe({
    next: (value: any) => {
      this.trips = value;

      this.message = value.length > 0
        ? `There are ${value.length} trips available.`
        : 'No trips found';
    },
    error: (err) => console.log(err)
  });
}
}