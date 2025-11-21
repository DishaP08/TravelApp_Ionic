// import { Component } from '@angular/core';
// import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
// import { addIcons } from 'ionicons';
// import { compassOutline, mapOutline, briefcaseOutline, shieldCheckmarkOutline } from 'ionicons/icons';
// import { AuthService } from 'src/app/services/auth';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-tabs',
//   templateUrl: 'tabs.page.html',
//   standalone: true,
//   imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, CommonModule],
// })
// export class TabsPage {
//   constructor(private authService: AuthService) {
//     addIcons({ compassOutline, mapOutline, briefcaseOutline, shieldCheckmarkOutline });
//   }

//   isAdmin(): boolean {
//       return this.authService.isAdmin();
//   }
// }

import { Component } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { compassOutline, mapOutline, briefcaseOutline, shieldCheckmarkOutline } from 'ionicons/icons';
import { AuthService } from 'src/app/services/auth';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { statsChartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  standalone: true,
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, CommonModule],
})
export class TabsPage {
  public isAdmin$: Observable<boolean>;
  public isTraveler$: Observable<boolean>; // <-- ADD THIS NEW OBSERVABLE

  constructor(private authService: AuthService) {
    addIcons({ compassOutline, mapOutline, briefcaseOutline, shieldCheckmarkOutline ,statsChartOutline});
    
    // This observable checks if 'ROLE_ADMIN' is present
    this.isAdmin$ = this.authService.userRoles$.pipe(
      map(roles => roles.includes('ROLE_ADMIN'))
    );
    
    // --- START OF NEW CODE ---
    // This new observable checks if 'ROLE_ADMIN' is NOT present.
    // This assumes anyone who isn't an admin is a traveler for tab purposes.
    this.isTraveler$ = this.authService.userRoles$.pipe(
      map(roles => !roles.includes('ROLE_ADMIN'))
    );
    // --- END OF NEW CODE ---
  }
}