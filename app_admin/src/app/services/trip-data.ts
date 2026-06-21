import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripData {
  private apiBaseUrl = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  getTrips(): Observable<any[]> {
    return this.http.get<any[]>(this.apiBaseUrl);
  }

  addTrip(formData: any): Observable<any> {
    return this.http.post<any>(this.apiBaseUrl, formData);
  }

  getTrip(tripCode: string): Observable<any> {
    return this.http.get<any>(`${this.apiBaseUrl}/${tripCode}`);
  }

  updateTrip(trip: any): Observable<any> {
    return this.http.put<any>(`${this.apiBaseUrl}/${trip.code}`, trip);
  }
}