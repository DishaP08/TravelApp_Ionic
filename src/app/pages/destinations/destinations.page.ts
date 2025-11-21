import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonThumbnail,
  IonSkeletonText,
  IonImg
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { Destination } from 'src/app/models/destination.model';
import { DestinationService } from 'src/app/services/destination';
import { SafeImagePipe } from 'src/app/pipes/safe-image-pipe';
@Component({
  selector: 'app-destinations',
  templateUrl: './destinations.page.html',
  styleUrls: ['./destinations.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonThumbnail,
      SafeImagePipe ,
    IonSkeletonText,
    IonImg
  ]
})
export class DestinationsPage implements OnInit {
  public destinations$!: Observable<Destination[]>;

  constructor(private destinationService: DestinationService, private router: Router) { }

  ngOnInit() {
  //  this.destinations$ = this.destinationService.getAllDestinations();
  }
   ionViewWillEnter() {
    console.log('Entering Destinations page, fetching fresh data...');
    // We now fetch the destinations here, ensuring the data is always fresh.
    this.destinations$ = this.destinationService.getAllDestinations();
  }

  viewDetails(destinationId: number) {
    this.router.navigate(['/tabs/destinations', destinationId]);
  }
}