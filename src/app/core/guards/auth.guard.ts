import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}
canActivate(route: ActivatedRouteSnapshot): boolean {
  const user = this.auth.getCurrentUser();

  if (!user) {
    this.router.navigate(['/login']);
    return false;
  }

  const allowedRoles = route.data['roles'] as Array<string>;
  if (!allowedRoles || allowedRoles.includes(user.role)) {
    return true;
  }

  this.router.navigate(['/unauthorized']);
  return false;
}
}
