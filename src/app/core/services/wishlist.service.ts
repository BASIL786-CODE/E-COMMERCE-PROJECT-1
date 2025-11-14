import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private wishlist: any[] = JSON.parse(localStorage.getItem('wishlist') || '[]');
  private wishlistSubject = new BehaviorSubject<any[]>(this.wishlist);
  wishlist$ = this.wishlistSubject.asObservable();

  addToWishlist(product: any) {
    if (!this.wishlist.find((p) => p.id === product.id)) {
      this.wishlist.push(product);
      this.updateStorage();
    }
  }

  removeFromWishlist(id: string) {
    this.wishlist = this.wishlist.filter((p) => p.id !== id);
    this.updateStorage();
  }

  isInWishlist(id: string): boolean {
    return this.wishlist.some((p) => p.id === id);
  }

  private updateStorage() {
    localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
    this.wishlistSubject.next(this.wishlist);
  }
}
