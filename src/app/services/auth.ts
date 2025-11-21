// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { environment } from 'src/environments/environment';
// import { BehaviorSubject, Observable, tap } from 'rxjs';
// import { Router } from '@angular/router';
// import { jwtDecode } from "jwt-decode";

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private apiUrl = `${environment.apiUrl}/auth`;
//   private _isAuthenticated = new BehaviorSubject<boolean>(false);
//   isAuthenticated$ = this._isAuthenticated.asObservable();

//   constructor(private http: HttpClient, private router: Router) {
//     this.loadToken();
//   }

//   private loadToken() {
//     const token = this.getToken();
//     if (token && !this.isTokenExpired(token)) {
//       this._isAuthenticated.next(true);
//     } else {
//       this._isAuthenticated.next(false);
//     }
//   }

//   login(credentials: { email: string, password: string }): Observable<any> {
//     return this.http.post<{ accessToken: string }>(`${this.apiUrl}/login`, credentials).pipe(
//       tap(response => {
//         this.setToken(response.accessToken);
//         this._isAuthenticated.next(true);
//       })
//     );
//   }

//   register(userInfo: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/register`, userInfo, { responseType: 'text' });
//   }

//   logout() {
//     localStorage.removeItem('jwt_token');
//     this._isAuthenticated.next(false);
//     this.router.navigate(['/login']);
//   }

//   setToken(token: string) {
//     localStorage.setItem('jwt_token', token);
//   }

//   getToken(): string | null {
//     return localStorage.getItem('jwt_token');
//   }

//   getUserRoles(): string[] {
//     const token = this.getToken();
//     if (token) {
//       try {
//         const decoded: any = jwtDecode(token);
//         // Assuming roles are in a 'roles' claim, which is common. Adjust if your JWT is different.
//         // Your backend doesn't seem to add roles to the JWT payload by default.
//         // You would need to modify JwtTokenProvider to add roles claim.
//         // For now, let's assume a 'roles' array exists in the decoded token.
//         // If not, this needs backend adjustment.
//          return decoded.roles || [];
//       } catch (error) {
//         return [];
//       }
//     }
//     return [];
//   }
  
//   isAdmin(): boolean {
//       // This is a placeholder. You NEED to add roles to your JWT payload on the backend
//       // for this to work correctly. A common way is to add a 'roles' claim.
//       // For now, we will decode and look for a role.
//       const token = this.getToken();
//       if (!token) return false;
//       const decoded: any = jwtDecode(token);
//       // Let's assume the roles are in an authority claim like Spring Security does.
//       return decoded.authorities?.includes('ROLE_ADMIN');
//   }


//   isTokenExpired(token: string): boolean {
//     try {
//       const decoded: any = jwtDecode(token);
//       return decoded.exp * 1000 < Date.now();
//     } catch (error) {
//       return true;
//     }
//   }
// }



import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { BehaviorSubject, Observable, Subject,tap } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private _isAuthenticated = new BehaviorSubject<boolean>(false);
  isAuthenticated$ = this._isAuthenticated.asObservable();
  
  // Keep track of the user's roles
  private userRoles = new BehaviorSubject<string[]>([]);
  userRoles$ = this.userRoles.asObservable();

  private authChange = new Subject<void>();
  public authChange$ = this.authChange.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.loadToken();
  }
  register(userInfo: any): Observable<any> {
    // FIX: Add { responseType: 'text' } to handle the String response from Spring Boot
    return this.http.post(`${this.apiUrl}/register`, userInfo, { responseType: 'text' });
  }
  private loadToken() {
    const token = this.getToken();
    if (token && !this.isTokenExpired(token)) {
      this._isAuthenticated.next(true);
      // Decode the token and store the roles when the app loads
      this.decodeAndStoreRoles(token);
    } else {
      this._isAuthenticated.next(false);
      this.userRoles.next([]); // Clear roles if no valid token
    }
  }

  login(credentials: { email: string, password: string }): Observable<any> {
    return this.http.post<{ accessToken: string }>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        this.setToken(response.accessToken);
        this._isAuthenticated.next(true);
        // Decode the token and store the roles on login
        this.decodeAndStoreRoles(response.accessToken);
            this.authChange.next();
      })
    );
  }

  // logout() {
  //   localStorage.removeItem('jwt_token');
  //   this._isAuthenticated.next(false);
  //   this.userRoles.next([]); // Clear roles on logout

  //      this.authChange.next(); 
  //          this.router.navigate(['/login']);
  // }
  logout() {
    // 1. Clear the token from storage
    localStorage.removeItem('jwt_token');

    // 2. Clear our internal state Subjects
    this._isAuthenticated.next(false);
    this.userRoles.next([]);

    // 3. Broadcast the auth change event for any components that need to clean up
    this.authChange.next();

    // --- START OF THE DEFINITIVE FIX ---
    // 4. Force a full reload of the application.
    // This destroys all services and components, clearing any lingering data.
    // We navigate to '/login' as the new entry point for the reloaded app.
    window.location.href = '/login';
    // --- END OF THE DEFINITIVE FIX ---

    // Note: The previous this.router.navigate(['/login']) is no longer needed
    // because window.location.href handles the navigation.
  }

  
  // --- START OF FIX ---
  // A helper function to handle decoding
  private decodeAndStoreRoles(token: string) {
    try {
      const decodedToken: any = jwtDecode(token);
      // The claim name "roles" MUST match what you set in the backend
      // The backend creates a string "ROLE_ADMIN,ROLE_USER", so we split it into an array
      const roles = decodedToken.roles ? decodedToken.roles.split(',') : [];
      this.userRoles.next(roles);
    } catch (error) {
      console.error('Error decoding token', error);
      this.userRoles.next([]);
    }
  }

  // The isAdmin() method now checks our stored roles
  isAdmin(): boolean {
    return this.userRoles.getValue().includes('ROLE_ADMIN');
  }
  // --- END OF FIX ---

  setToken(token: string) {
    localStorage.setItem('jwt_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  isTokenExpired(token: string): boolean {
    try {
      const decoded: any = jwtDecode(token);
      return decoded.exp * 1000 < Date.now();
    } catch (error) {
      return true;
    }
  }
}