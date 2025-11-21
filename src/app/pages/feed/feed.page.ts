// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import {
//   IonHeader,
//   IonToolbar,
//   IonTitle,
//   IonContent,
//   IonList,
//   IonCard,
//   IonCardHeader,
//   IonCardTitle,
//   IonCardSubtitle,
//   IonCardContent,
//   IonImg,
//   IonLabel,
//   IonItem
// } from '@ionic/angular/standalone';
// import { TripService } from 'src/app/services/trip';
// import { Trip } from 'src/app/models/trip.model';
// import { Observable } from 'rxjs';
// import { SafeImagePipe } from 'src/app/pipes/safe-image-pipe';
// import { addIcons } from 'ionicons'; // Import addIcons
// import { star } from 'ionicons/icons'; // Import the star icon

// import { IonIcon } from '@ionic/angular/standalone';
// @Component({
//   selector: 'app-feed',
//   templateUrl: './feed.page.html',
//   styleUrls: ['./feed.page.scss'],
//   standalone: true,
//   imports: [
//     CommonModule,
//     IonHeader,
//     IonToolbar,
//     IonTitle,
//     IonContent,
//     IonList,
//     IonCard,
//     IonCardHeader,
//     IonCardTitle,
//     IonCardSubtitle,
//     IonCardContent,
//     IonImg,
//     IonLabel,
//     IonItem,
//     IonIcon,
//     SafeImagePipe
//   ],
// })
// export class FeedPage implements OnInit {
//   public feed$!: Observable<Trip[]>;

//   constructor(private tripService: TripService) {
//     addIcons({ star });
//   }

//   ngOnInit() {
//     this.feed$ = this.tripService.getPublicFeed();
//   }
// }


// import { Component, OnDestroy, OnInit } from '@angular/core'; // <-- Import OnDestroy
// import { CommonModule } from '@angular/common';
// import {
//   IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonCard, IonCardHeader,
//   IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonLabel, IonItem,
//   IonIcon, IonRefresher, IonRefresherContent // <-- Add Refresher imports
// } from '@ionic/angular/standalone';
// import { TripService } from 'src/app/services/trip';
// import { Trip } from 'src/app/models/trip.model';
// import { Observable, Subject } from 'rxjs'; // <-- Import Subject
// import { SafeImagePipe } from 'src/app/pipes/safe-image-pipe';
// import { addIcons } from 'ionicons';
// import { star } from 'ionicons/icons';
// import { takeUntil } from 'rxjs/operators'; // <-- Import takeUntil

// @Component({
//   selector: 'app-feed',
//   templateUrl: './feed.page.html',
//   styleUrls: ['./feed.page.scss'],
//   standalone: true,
//   imports: [
//     CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonCard,
//     IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg,
//     IonLabel, IonItem, IonIcon, SafeImagePipe, IonRefresher, IonRefresherContent // <-- Add Refresher imports
//   ],
// })
// export class FeedPage implements OnInit, OnDestroy {
//   public feed$!: Observable<Trip[]>;
//   private destroy$ = new Subject<void>(); // For unsubscribing to prevent memory leaks

//   constructor(private tripService: TripService) {
//     addIcons({ star });
//   }

//   ngOnInit() {
//     this.loadFeed(); // Initial load

//     // --- START OF FIX ---
//     // Listen for the refresh broadcast from the TripService
//     this.tripService.feedRefresh$
//       .pipe(
//         takeUntil(this.destroy$) // Automatically unsubscribe when the component is destroyed
//       )
//       .subscribe(() => {
//         console.log('Feed page received refresh event. Reloading feed...');
//         this.loadFeed(); // Re-fetch the feed data
//       });
//     // --- END OF FIX ---
//   }

//   // A dedicated method for loading/reloading the feed
//   loadFeed(event?: any) {
//     this.feed$ = this.tripService.getPublicFeed();
//     if(event) {
//         event.target.complete();
//     }
//   }

//   // Best practice: Unsubscribe from observables when the component is destroyed
//   ngOnDestroy() {
//     this.destroy$.next();
//     this.destroy$.complete();
//   }
// }


import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // Import DatePipe
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonCard, IonCardHeader,
  IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonLabel, IonItem,
  IonIcon, IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';
import { TripService } from 'src/app/services/trip';
import { Trip } from 'src/app/models/trip.model';
import { Observable, Subject } from 'rxjs';
import { SafeImagePipe } from 'src/app/pipes/safe-image-pipe';
import { addIcons } from 'ionicons';
// Import the new icons we need for the stylish layout
import { star, calendarOutline, personCircleOutline } from 'ionicons/icons';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.page.html',
  styleUrls: ['./feed.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DatePipe, // Add DatePipe here
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonCard,
    IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg,
    IonLabel, IonItem, IonIcon, SafeImagePipe, IonRefresher, IonRefresherContent
  ],
})
export class FeedPage implements OnInit, OnDestroy {
  public feed$!: Observable<Trip[]>;
  private destroy$ = new Subject<void>();

  constructor(private tripService: TripService) {
    
    addIcons({ star, calendarOutline, personCircleOutline });
  }

  ngOnInit() {
    this.loadFeed();

    this.tripService.feedRefresh$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        console.log('Feed page received refresh event. Reloading feed...');
        this.loadFeed();
      });
  }

  loadFeed(event?: any) {
    this.feed$ = this.tripService.getPublicFeed();
    if (event) {
      event.target.complete();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}