import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, FormsModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListingComponent implements OnInit {

  trips: Trip[] = [];
  filteredTrips: Trip[] = [];
  searchText = '';
  sortOption = 'name';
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

  public applyFilters(): void {
    const search = this.searchText.toLowerCase();

    this.filteredTrips = this.trips.filter(trip =>
      trip.name.toLowerCase().includes(search) ||
      trip.code.toLowerCase().includes(search)
    );

    switch (this.sortOption) {
      case 'price':
        this.filteredTrips.sort(
          (a, b) => Number(a.perPerson) - Number(b.perPerson)
        );
        break;

      case 'length':
        this.filteredTrips.sort(
          (a, b) => a.length.localeCompare(b.length)
        );
        break;

      default:
        this.filteredTrips.sort(
          (a, b) => a.name.localeCompare(b.name)
        );
    }
  }

  private getStuff(): void {
    this.tripData.getTrips().subscribe({
      next: (value: Trip[]) => {
        this.trips = value;
        this.filteredTrips = value;

        this.message = value.length > 0
          ? `There are ${value.length} trips available.`
          : 'No trips found';
      },

      error: (err) => {
        console.log(err);
      }
    });
  }
}
