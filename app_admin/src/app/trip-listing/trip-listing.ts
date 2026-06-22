import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';
import { Authentication } from '../services/authentication';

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
    private router: Router,
    private authenticationService: Authentication
  ) {}

  ngOnInit(): void {
    this.getStuff();
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  private getStuff(): void {
    this.tripData.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value;

        this.message = value.length > 0
          ? `There are ${value.length} trips available.`
          : 'No trips found';
      },
      error: (err) => console.log(err)
    });
  }
}