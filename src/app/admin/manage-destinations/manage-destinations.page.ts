import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItemSliding, IonItem, IonLabel,
  IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton, IonRefresher, IonRefresherContent,
  IonButtons, IonBackButton, AlertController, ModalController, ToastController // <-- Import ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, createOutline, trashOutline } from 'ionicons/icons';
import { Destination } from 'src/app/models/destination.model';
import { DestinationService } from 'src/app/services/destination';
import { AdminService } from 'src/app/services/admin';
import { DestinationFormComponent } from 'src/app/components/destination-form/destination-form.component';
import { finalize } from 'rxjs/operators'; // <-- Import finalize

@Component({
  selector: 'app-manage-destinations',
  templateUrl: './manage-destinations.page.html',
  styleUrls: ['./manage-destinations.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItemSliding, IonItem, IonLabel,
    IonItemOptions, IonItemOption, IonIcon, IonFab, IonFabButton, IonRefresher, IonRefresherContent,
    IonButtons, IonBackButton
  ]
})
export class ManageDestinationsPage implements OnInit {
  destinations: Destination[] = [];

  constructor(
    private destinationService: DestinationService,
    private adminService: AdminService,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {
    addIcons({ add, createOutline, trashOutline });
  }

  ngOnInit() {
    this.loadDestinations();
  }

 
  loadDestinations(event?: any) {
    this.destinationService.getAllDestinations()
      .pipe(
      
        finalize(() => {
          if (event) {
            event.target.complete();
          }
        })
      )
      .subscribe(data => {
        this.destinations = data;
      });
  }

  async openDestinationForm(destination: Destination | null = null) {
    const modal = await this.modalCtrl.create({
      component: DestinationFormComponent,
      componentProps: { destination }
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'submit') {
      if (destination && destination.id) {
      
        this.adminService.updateDestination(destination.id, data).subscribe(() => {
          this.presentToast('Destination updated successfully!');
          this.loadDestinations(); 
        });
      } else {
       
        this.adminService.createDestination(data).subscribe(() => {
          this.presentToast('Destination created successfully!');
          this.loadDestinations(); 
        });
      }
    }
  }

  async deleteDestination(destinationId: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirm Delete',
      message: 'Are you sure you want to delete this destination?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          handler: () => {
           
            this.adminService.deleteDestination(destinationId).subscribe(() => {
              this.presentToast('Destination deleted successfully!');
              this.loadDestinations();
            });
          }
        }
      ]
    });
    await alert.present();
  }

  
  async presentToast(message: string) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 2000,
      color: 'success'
    });
    toast.present();
  }
}