import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonButtons, IonBackButton, IonButton, IonIcon, IonRefresher, IonRefresherContent,
  IonChip, ToastController
} from '@ionic/angular/standalone';
import { Trip } from 'src/app/models/trip.model';
import { AdminService } from 'src/app/services/admin';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline, star, starOutline } from 'ionicons/icons';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-manage-trips',
  templateUrl: './manage-trips.page.html',
  styleUrls: ['./manage-trips.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
    IonLabel, IonButtons, IonBackButton, IonButton, IonIcon, IonRefresher, IonRefresherContent,
    IonChip
  ]
})
export class ManageTripsPage implements OnInit {
  allTrips: Trip[] = [];

  constructor(
    private adminService: AdminService,
    private toastCtrl: ToastController
  ) {
    addIcons({ checkmarkCircleOutline, closeCircleOutline, star, starOutline });
  }

  ngOnInit() {
    this.loadTrips();
  }

  loadTrips(event?: any) {
    this.adminService.getAllTrips()
      .pipe(finalize(() => event?.target.complete()))
      .subscribe(trips => {
        this.allTrips = trips;
      });
  }

  approve(tripId: number) {
    this.adminService.approveTrip(tripId).subscribe(() => {
      this.presentToast('Trip approved!');
      this.loadTrips();
    });
  }

  reject(tripId: number) {
    this.adminService.rejectTrip(tripId).subscribe(() => {
      this.presentToast('Trip rejected!');
      this.loadTrips();
    });
  }

  toggleFeature(trip: Trip) {
    const action = trip.featured 
      ? this.adminService.unfeatureTrip(trip.id) 
      : this.adminService.featureTrip(trip.id);
      
    action.subscribe(() => {
      this.presentToast(`Trip ${trip.featured ? 'unfeatured' : 'featured'}!`);
      this.loadTrips();
    });
  }
  
  async presentToast(message: string) {
    const toast = await this.toastCtrl.create({ message, duration: 2000, color: 'success' });
    toast.present();
  }
}