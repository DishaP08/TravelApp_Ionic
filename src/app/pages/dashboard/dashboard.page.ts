import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';
import { DashboardService } from 'src/app/services/dashboard';
import { TravellerDashboard } from 'src/app/models/dashboard.model';
import { NgxChartsModule } from '@swimlane/ngx-charts'; // <-- Import NgxChartsModule
import { finalize } from 'rxjs/operators';

// Define a type for the chart data
interface ChartData {
  name: string;
  value: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule, NgxChartsModule, // <-- Add NgxChartsModule
    IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonRefresher, IonRefresherContent
  ]
})
export class DashboardPage implements OnInit {
  dashboardStats: TravellerDashboard | null = null;
  tripCategoryData: ChartData[] = [];
  
  // Chart options
  view: [number, number] = [350, 300]; // Width, Height
  gradient: boolean = true;
  showLegend: boolean = true;
  showLabels: boolean = true;
  isDoughnut: boolean = false;
  colorScheme = 'vivid';


  constructor(private dashboardService: DashboardService) { }

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard(event?: any) {
    this.dashboardService.getTravellerDashboard()
      .pipe(finalize(() => event?.target.complete()))
      .subscribe(stats => {
        this.dashboardStats = stats;
        // Transform the map from the backend into the array format ngx-charts needs
        this.tripCategoryData = Object.entries(stats.tripsByCategory).map(([key, value]) => ({
          name: key,
          value: value
        }));
      });
  }

  // A helper to make sure the view array is immutable for ngx-charts
  get chartView(): [number, number] {
    return [350, 300];
  }
}