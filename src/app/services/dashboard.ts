import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { AdminDashboard, TravellerDashboard } from '../models/dashboard.model';
import { Subject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = `${environment.apiUrl}/dashboard`;

  
  private adminDashboardNeedsRefresh = new Subject<void>();
  public adminDashboardRefresh$ = this.adminDashboardNeedsRefresh.asObservable();
 

  constructor(private http: HttpClient) { }

  
  triggerAdminDashboardRefresh() {
    console.log('Broadcasting admin dashboard refresh event...');
    this.adminDashboardNeedsRefresh.next();
  }
 

  getAdminDashboard(): Observable<AdminDashboard> {
    return this.http.get<AdminDashboard>(`${this.apiUrl}/admin`);
  }

  getTravellerDashboard(): Observable<TravellerDashboard> {
    return this.http.get<TravellerDashboard>(`${this.apiUrl}/traveller`);
  }
}