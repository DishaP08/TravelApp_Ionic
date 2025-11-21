import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './guards/auth-guard'; // Corrected import path
import { autoLoginGuard } from './guards/auto-login-guard';

export const routes: Routes = [
  // The very first route checked. It will redirect the user appropriately.
  {
    path: '',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage),
    canActivate: [autoLoginGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./auth/register/register.page').then( m => m.RegisterPage)
  },
  // The '/tabs' path now correctly loads all the tabbed pages
  {
    path: 'tabs', // Changed from '' to 'tabs'
    loadChildren: () => import('./pages/tabs/tabs.routes').then((m) => m.routes),
  },
  // Admin routes are top-level so they don't show the tabs bar
  {
    path: 'admin/pending-trips',
    loadComponent: () => import('./admin/pending-trips/pending-trips.page').then( m => m.PendingTripsPage),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'admin/manage-destinations',
    loadComponent: () => import('./admin/manage-destinations/manage-destinations.page').then( m => m.ManageDestinationsPage),
    canActivate: [authGuard, adminGuard]
  },
    {
    path: 'admin/manage-trips', // <-- NEW ROUTE
    loadComponent: () => import('./admin/manage-trips/manage-trips.page').then( m => m.ManageTripsPage),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'manage-trips',
    loadComponent: () => import('./admin/manage-trips/manage-trips.page').then( m => m.ManageTripsPage)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.page').then( m => m.DashboardPage)
  },
];