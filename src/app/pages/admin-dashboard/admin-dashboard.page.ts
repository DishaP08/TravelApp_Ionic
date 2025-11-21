import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard,
  IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel,
  IonIcon, IonButtons, IonButton, IonSpinner, IonRefresher, IonRefresherContent,ToastController
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { AdminDashboard } from 'src/app/models/dashboard.model';
import { DashboardService } from 'src/app/services/dashboard';
import { addIcons } from 'ionicons';
// --- START OF CHANGE: Import a new set of icons for the stylish dashboard ---
import {
  logOutOutline, mapOutline, chevronForwardOutline, peopleCircleOutline,
  paperPlaneOutline, hourglassOutline, checkmarkDoneCircleOutline,
  closeCircleOutline, starOutline
} from 'ionicons/icons';
// --- END OF CHANGE ---
import { AuthService } from 'src/app/services/auth';
import { takeUntil } from 'rxjs/operators';



@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonGrid,
    IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList,
    IonItem, IonLabel, IonIcon, IonButtons, IonButton, IonRefresher,
    IonRefresherContent, IonSpinner
  ]
})
export class AdminDashboardPage implements OnInit, OnDestroy {
  dashboardStats$!: Observable<AdminDashboard>;
  private destroy$ = new Subject<void>();

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService,
     private toastController: ToastController
  ) {
    // --- START OF CHANGE: Add the new icons ---
    addIcons({
      logOutOutline, mapOutline, chevronForwardOutline, peopleCircleOutline,
      paperPlaneOutline, hourglassOutline, checkmarkDoneCircleOutline,
      closeCircleOutline, starOutline
    });
    // --- END OF CHANGE ---
  }

  ngOnInit() {
    this.loadDashboard();
    this.dashboardService.adminDashboardRefresh$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        console.log('Admin dashboard received refresh event. Reloading stats...');
        this.loadDashboard();
      });
  }

  loadDashboard(event?: any) {
    this.dashboardStats$ = this.dashboardService.getAdminDashboard();
    if (event) {
      event.target.complete();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // logout() {
  //   this.authService.logout();
  
  // }

  async logout() {
    this.authService.logout();
    const toast = await this.toastController.create({
      message: 'Logged out successfully',
      duration: 10000, // The toast will be displayed for 2 seconds
      position: 'bottom' // You can change the position to 'top' or 'middle'
    });
    await toast.present();
  }
}