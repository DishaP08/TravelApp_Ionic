import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take, tap } from 'rxjs'; // Import tap
import { AuthService } from '../services/auth';

export const autoLoginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // DEBUG LOG 5: See when the guard starts running
  console.log('autoLoginGuard is running...');

  return authService.isAuthenticated$.pipe(
    take(1),
    // DEBUG LOG 6: Use tap() to see the value from the service
    tap(isAuthenticated => {
      console.log('autoLoginGuard received isAuthenticated:', isAuthenticated);
    }),
    map(isAuthenticated => {
      if (isAuthenticated) {
        // DEBUG LOG 7: See where it redirects if authenticated
        console.log('Redirecting to /tabs/feed');
        router.navigate(['/tabs/feed']);
        return false;
      } else {
        // DEBUG LOG 8: See where it redirects if NOT authenticated
        console.log('Redirecting to /login');
        router.navigate(['/login']);
        return false;
      }
    })
  );
};