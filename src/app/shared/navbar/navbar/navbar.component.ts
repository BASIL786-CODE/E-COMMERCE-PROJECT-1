import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/core/models/user.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { CartService } from 'src/app/core/services/cart.services';
import { WishlistService } from 'src/app/core/services/wishlist.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
 
})
export class NavbarComponent {
  
   currentUser: User | null = null;
    cartCount: number = 0;
  wishlistCount: number=0;

  constructor(private auth: AuthService ,private cartservice:CartService,private wishlistservice:WishlistService) {}

  ngOnInit(): void {
  
    this.auth.currentUser$.subscribe((user) => {
      this.currentUser = user;
       this.auth.currentUser$.subscribe(user => this.currentUser = user);

    this.cartservice.cart$.subscribe(items => {
      this.cartCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
    });
    });
    this.wishlistservice.wishlist$.subscribe((items) => {
      this.wishlistCount = items.length;
    });
  }

  logout(): void {
    this.auth.logout();
  }
}
