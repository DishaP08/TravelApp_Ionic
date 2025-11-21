import { Component, OnInit } from '@angular/core'; // We can keep OnInit for consistency if we want, but it's not the main hook anymore.
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItemSliding, IonItem, IonLabel,
  IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton, IonRefresher,
  IonRefresherContent, AlertController, ModalController, IonButtons, IonButton
} from '@ionic/angular/standalone';
import { Trip } from 'src/app/models/trip.model';
import { TripService } from 'src/app/services/trip';
import { addIcons } from 'ionicons';
import { add, createOutline, trashOutline, logOutOutline } from 'ionicons/icons';
import { TripFormComponent } from 'src/app/components/trip-form/trip-form.component';
import { AuthService } from 'src/app/services/auth';

@Component({
  selector: 'app-my-trips',
  templateUrl: './my-trips.page.html',
  styleUrls: ['./my-trips.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItemSliding,
    IonItem, IonLabel, IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton,
    IonRefresher, IonRefresherContent, IonButtons, IonButton
  ]
})

export class MyTripsPage implements OnInit {
  myTrips: Trip[] = [];
  
  private initialLoadDone = false;

  constructor(
    private tripService: TripService,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private authService: AuthService
  ) {
    addIcons({ add, createOutline, trashOutline, logOutOutline });
  }

  
  ngOnInit() {
   
  }

 
  ionViewWillEnter() {
    console.log('ionViewWillEnter fired on MyTripsPage. Reloading data...');
    this.loadMyTrips();
  }
  

  loadMyTrips(event?: any) {
    this.tripService.getMyTrips().subscribe(trips => {
      this.myTrips = trips;
      if (event) {
        event.target.complete();
      }
    });
  }

  // // All other methods (openTripForm, deleteTrip, logout) remain exactly the same.
  // async openTripForm(trip: Trip | null = null) {
  //   const modal = await this.modalCtrl.create({
  //     component: TripFormComponent,
  //     componentProps: { trip }
  //   });
  //   modal.present();

  //   const { data, role } = await modal.onWillDismiss();

  //   if (role === 'submit') {
  //     if (trip && trip.id) {
  //       this.tripService.updateTrip(trip.id, data).subscribe(() => this.loadMyTrips());
  //     } else {
  //       this.tripService.createTrip(data).subscribe(() => this.loadMyTrips());
  //     }
  //   }
  // }
 async openTripForm(trip: Trip | null = null) {
    const modal = await this.modalCtrl.create({
      component: TripFormComponent,
      componentProps: { trip }
    });
  
    await modal.present();

    
    const { data, role } = await modal.onWillDismiss();

    
    if (role === 'submit') {
      
      
      if (trip && trip.id) {
       
        this.tripService.updateTrip(trip.id, data).subscribe(() => {
          console.log('Trip updated. Refreshing list...');
         
          this.loadMyTrips(); 
        });
      } else {
       
        this.tripService.createTrip(data).subscribe(() => {
          console.log('Trip created. Refreshing list...');
         
          this.loadMyTrips(); 
        });
      }
    }
   
  }

  async deleteTrip(tripId: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirm Delete',
      message: 'Are you sure you want to delete this trip?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          handler: () => {
            this.tripService.deleteTrip(tripId).subscribe(() => this.loadMyTrips());
          }
        }
      ]
    });
    await alert.present();
  }

  logout() {
   
    this.authService.logout();
  }
}