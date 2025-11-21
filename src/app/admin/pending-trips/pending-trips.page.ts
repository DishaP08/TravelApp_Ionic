import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButtons, IonBackButton, IonButton } from '@ionic/angular/standalone';
import { Trip } from 'src/app/models/trip.model';
import { AdminService } from 'src/app/services/admin';

@Component({
  selector: 'app-pending-trips',
  templateUrl: './pending-trips.page.html',
  styleUrls: ['./pending-trips.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButtons, IonBackButton, IonButton]
})
export class PendingTripsPage implements OnInit {
  pendingTrips: Trip[] = [];

  constructor(private adminService: AdminService) { }

  ngOnInit() {
    this.loadPendingTrips();
  }

  loadPendingTrips() {
    this.adminService.getPendingTrips().subscribe(trips => {
      this.pendingTrips = trips;
    });
  }

  approve(tripId: number) {
    this.adminService.approveTrip(tripId).subscribe(() => this.loadPendingTrips());
  }

  reject(tripId: number) {
    this.adminService.rejectTrip(tripId).subscribe(() => this.loadPendingTrips());
  }
}