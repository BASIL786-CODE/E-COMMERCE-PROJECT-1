import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, throwError } from 'rxjs';
import { User } from '../models/user.model';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Login, signup } from '../models/auth.model';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/user';
  private currentUserSubject = new BehaviorSubject<User | null>(this.loadUser());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {}

  signup(userdata: signup) {
    return this.http.get<User[]>(`${this.apiUrl}?email=${userdata.email}`).pipe(
      map(users => {
        if (users.length > 0) {
          this.toastr.error('User already exists', 'Error');
          throw new Error('User already exists');
        } else {
          this.http.post<User>(this.apiUrl, userdata).subscribe({
            next: (user) => {
              this.toastr.success('Signup successful', 'Welcome!');
              this.router.navigate(['/login']);
            },
            error: (err) => console.error(err)
          });
        }
      })
    );
  }

  login(userdata: Login): Observable<User> {
    return this.http
      .get<User[]>(`${this.apiUrl}?email=${userdata.email}&password=${userdata.password}`)
      .pipe(
        map(users => {
          if (users.length === 0) {
            throw new Error('Invalid email or password');
          }

          const user = users[0];
          this.setsession(user);

          // Redirect based on role
          if (user.role === 'admin') {
            this.router.navigate(['/overview']);
          } else {
            this.router.navigate(['/home']);
          }

          this.toastr.success('Login successful', 'Welcome!');
          return user;
        })
      );
  }

  private setsession(user: User) {
    localStorage.setItem('current_user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  logout(redirectUrl: string = '/login') {
    localStorage.removeItem('current_user');
    this.currentUserSubject.next(null);
    this.router.navigateByUrl(redirectUrl);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.getCurrentUser();
  }

  private loadUser(): User | null {
    const u = localStorage.getItem('current_user');
    return u ? JSON.parse(u) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('current_user');
  }
}
