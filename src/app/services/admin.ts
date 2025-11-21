import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip.model';
import { Destination } from '../models/destination.model';
import { TripService } from './trip'; 
import { tap } from 'rxjs';

import { DashboardService } from './dashboard';
@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = `${environment.apiUrl}/admin`;
   private baseApiUrl = environment.apiUrl;
  constructor(private http: HttpClient,private tripService: TripService,private dashboardService: DashboardService ) { }

  // // Trip Moderation
  // getPendingTrips(): Observable<Trip[]> {
  //   return this.http.get<Trip[]>(`${this.apiUrl}/trips/pending`);
  // }
 
  getAllTrips(): Observable<Trip[]> {
  
    return this.http.get<Trip[]>(`${this.baseApiUrl}/trips/all`);
  }

 
  getPendingTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${this.apiUrl}/trips/pending`);
  }
  // approveTrip(tripId: number): Observable<Trip> {
  //   return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/approve`, {});
  // }
approveTrip(tripId: number): Observable<Trip> {
    return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/approve`, {}).pipe(
    
      tap(() => {
      
        this.tripService.triggerFeedRefresh();
         this.dashboardService.triggerAdminDashboardRefresh();
      })
    );
  }
  // rejectTrip(tripId: number): Observable<Trip> {
  //   return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/reject`, {});
    
  // }
 rejectTrip(tripId: number): Observable<Trip> {
    return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/reject`, {}).pipe(
      tap(() => {
      
        this.dashboardService.triggerAdminDashboardRefresh(); 
      })
    );
  }
  
  createDestination(destination: Partial<Destination>): Observable<Destination> {
    return this.http.post<Destination>(`${this.apiUrl}/destinations`, destination);
  }

  updateDestination(id: number, destination: Partial<Destination>): Observable<Destination> {
    return this.http.put<Destination>(`${this.apiUrl}/destinations/${id}`, destination);
  }

  deleteDestination(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/destinations/${id}`, { responseType: 'text' });
  }

  //  featureTrip(tripId: number): Observable<Trip> {
  //   return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/feature`, {});
  // }

  // unfeatureTrip(tripId: number): Observable<Trip> {
  //   return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/unfeature`, {});
  // }

    featureTrip(tripId: number): Observable<Trip> {
    return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/feature`, {}).pipe(
      tap(() => this.dashboardService.triggerAdminDashboardRefresh())
    );
  }

  unfeatureTrip(tripId: number): Observable<Trip> {
    return this.http.put<Trip>(`${this.apiUrl}/trips/${tripId}/unfeature`, {}).pipe(
      tap(() => this.dashboardService.triggerAdminDashboardRefresh())
    );
  }
}