// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { environment } from 'src/environments/environment';
// import { Observable } from 'rxjs';
// import { Trip } from '../models/trip.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class TripService {
//   private apiUrl = environment.apiUrl;

//   constructor(private http: HttpClient) {}

//   getPublicFeed(): Observable<Trip[]> {
//     return this.http.get<Trip[]>(`${this.apiUrl}/feed`);
//   }

//   getMyTrips(): Observable<Trip[]> {
//     return this.http.get<Trip[]>(`${this.apiUrl}/trips/my-trips`);
//   }

//   getTripById(id: number): Observable<Trip> {
//     return this.http.get<Trip>(`${this.apiUrl}/trips/${id}`);
//   }

//   createTrip(trip: Partial<Trip>): Observable<Trip> {
//     return this.http.post<Trip>(`${this.apiUrl}/trips`, trip);
//   }

//   updateTrip(id: number, trip: Partial<Trip>): Observable<Trip> {
//     return this.http.put<Trip>(`${this.apiUrl}/trips/${id}`, trip);
//   }

//   deleteTrip(id: number): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/trips/${id}`, { responseType: 'text' });
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'; // <-- Import HttpParams
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip.model';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private apiUrl = environment.apiUrl;

 
  private feedNeedsRefresh = new Subject<void>();
  
  
  public feedRefresh$ = this.feedNeedsRefresh.asObservable();
 
  constructor(private http: HttpClient) {}

 triggerFeedRefresh() {
    console.log('Broadcasting feed refresh event...');
    this.feedNeedsRefresh.next();
  }
  getPublicFeed(): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${this.apiUrl}/feed`);
  }
  
  // getPublicFeed(): Observable<Trip[]> {
  //   return this.http.get<Trip[]>(`${this.apiUrl}/feed`);
  // }

 
  getMyTrips(): Observable<Trip[]> {
   
    const cacheBust = new Date().getTime();
    
    
    const params = new HttpParams().set('_cacheBust', cacheBust);

   
    return this.http.get<Trip[]>(`${this.apiUrl}/trips/my-trips`, { params });
  }


  getTripById(id: number): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiUrl}/trips/${id}`);
  }

  createTrip(trip: Partial<Trip>): Observable<Trip> {
    return this.http.post<Trip>(`${this.apiUrl}/trips`, trip);
  }

  updateTrip(id: number, trip: Partial<Trip>): Observable<Trip> {
    return this.http.put<Trip>(`${this.apiUrl}/trips/${id}`, trip);
  }

  deleteTrip(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/trips/${id}`, { responseType: 'text' });
  }

 
}