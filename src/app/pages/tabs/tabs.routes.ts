import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { authGuard, adminGuard } from 'src/app/guards/auth-guard';

export const routes: Routes = [
  {
    
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'feed',
        loadComponent: () =>
          import('../feed/feed.page').then((m) => m.FeedPage),
      },
      {
        path: 'destinations',
        children: [
          {
            path: '',
            loadComponent: () => import('../destinations/destinations.page').then((m) => m.DestinationsPage),
          },
          {
            path: ':id',
            loadComponent: () => import('../destination-detail/destination-detail.page').then((m) => m.DestinationDetailPage),
          }
        ]
      },

      {
  path: 'dashboard',
  loadComponent: () =>
    import('../dashboard/dashboard.page').then((m) => m.DashboardPage),
  canActivate: [authGuard] // Protected route
},
      {
        path: 'my-trips',
        loadComponent: () =>
          import('../my-trips/my-trips.page').then((m) => m.MyTripsPage),
        canActivate: [authGuard] // Protected route
      },
      {
        path: 'admin',
        loadComponent: () =>
          import('../admin-dashboard/admin-dashboard.page').then((m) => m.AdminDashboardPage),
        canActivate: [authGuard, adminGuard] 
      },
      {
       
        path: '',
        redirectTo: 'feed', 
        pathMatch: 'full',
      },
    ],
  },
  
];