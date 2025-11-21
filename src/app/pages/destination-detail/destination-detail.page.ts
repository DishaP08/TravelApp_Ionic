// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute } from '@angular/router';
// import {
//   IonHeader,
//   IonToolbar,
//   IonTitle,
//   IonContent,
//   IonBackButton,
//   IonButtons,
//   IonCard,
//   IonCardHeader,
//   IonCardTitle,
//   IonCardSubtitle,
//   IonCardContent,
//   IonImg,
//   IonChip,
//   IonIcon
// } from '@ionic/angular/standalone';
// import { map, switchMap } from 'rxjs';
// import { Destination } from 'src/app/models/destination.model';
// import { DestinationService } from 'src/app/services/destination';
// import { addIcons } from 'ionicons';
// import { timeOutline, flagOutline } from 'ionicons/icons';
// import { IonLabel } from '@ionic/angular/standalone';


// @Component({
//   selector: 'app-destination-detail',
//   templateUrl: './destination-detail.page.html',
//   styleUrls: ['./destination-detail.page.scss'],
//   standalone: true,
//   imports: [
//     CommonModule,
//     IonHeader,
//     IonToolbar,
//     IonTitle,
//     IonContent,
//     IonBackButton,
//     IonButtons,
//     IonCard,
//     IonCardHeader,
//     IonCardTitle,
//     IonCardSubtitle,
//     IonCardContent,
//     IonImg,
//     IonChip,
//     IonLabel,
//     IonIcon
//   ]
// })
// export class DestinationDetailPage implements OnInit {
//   destination!: Destination;

//   constructor(
//     private route: ActivatedRoute,
//     private destinationService: DestinationService
//   ) {
//     addIcons({ timeOutline, flagOutline });
//   }

//   ngOnInit() {
//     this.route.paramMap.pipe(
//       map(params => +params.get('id')!),
//       switchMap(id => this.destinationService.getDestinationById(id))
//     ).subscribe(destination => {
//       this.destination = destination;
//     });
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonChip,
  IonIcon,
  IonSpinner,
  IonLabel // IonLabel should already be here
} from '@ionic/angular/standalone';
import { map, switchMap } from 'rxjs';
import { Destination } from 'src/app/models/destination.model';
import { DestinationService } from 'src/app/services/destination';
import { addIcons } from 'ionicons';
// Import new icons for a richer detail view
import { timeOutline, flagOutline, locationOutline, sparklesOutline } from 'ionicons/icons';
import { SafeImagePipe } from 'src/app/pipes/safe-image-pipe';

@Component({
  selector: 'app-destination-detail',
  templateUrl: './destination-detail.page.html',
  styleUrls: ['./destination-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    SafeImagePipe, // <-- Add SafeImagePipe
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSpinner,
    IonBackButton,
    IonButtons,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonChip,
    IonLabel,
    IonIcon
  ]
})
export class DestinationDetailPage implements OnInit {
  destination: Destination | null = null;
  // This property will control the toolbar's background visibility
  showToolbarBackground = false;

  constructor(
    private route: ActivatedRoute,
    private destinationService: DestinationService
  ) {
    // Add all the icons we'll use in our new stylish template
    addIcons({ timeOutline, flagOutline, locationOutline, sparklesOutline });
  }

  ngOnInit() {
    this.route.paramMap.pipe(
      map(params => {
        const id = params.get('id');
        if (!id) {
          throw new Error('No ID found');
        }
        return +id;
      }),
      switchMap(id => this.destinationService.getDestinationById(id))
    ).subscribe(destination => {
      this.destination = destination;
    });
  }

  // This function is called every time the user scrolls the content
  onScroll(event: CustomEvent) {
    const scrollTop = event.detail.scrollTop;
    // We show the background when the user has scrolled 150px down
    this.showToolbarBackground = scrollTop > 150;
  }
}