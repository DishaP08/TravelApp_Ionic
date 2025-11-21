// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { environment } from 'src/environments/environment';
// import { Observable } from 'rxjs';
// import { Destination } from '../models/destination.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class DestinationService {
//   private apiUrl = `${environment.apiUrl}/destinations`;

//   constructor(private http: HttpClient) { }

//   getAllDestinations(): Observable<Destination[]> {
//     return this.http.get<Destination[]>(this.apiUrl);
//   }

//   getDestinationById(id: number): Observable<Destination> {
//     return this.http.get<Destination>(`${this.apiUrl}/${id}`);
//   }
// }


import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'; // <-- Import HttpParams
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Destination } from '../models/destination.model';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {
  private apiUrl = `${environment.apiUrl}/destinations`;

  constructor(private http: HttpClient) { }

  getAllDestinations(): Observable<Destination[]> {
    
    const cacheBust = new Date().getTime();
    
    
    const params = new HttpParams().set('_cacheBust', cacheBust);

    
    return this.http.get<Destination[]>(this.apiUrl, { params });
   
  }

  getDestinationById(id: number): Observable<Destination> {
   
    const params = new HttpParams().set('_cacheBust', new Date().getTime());
    return this.http.get<Destination>(`${this.apiUrl}/${id}`, { params });
  }
}