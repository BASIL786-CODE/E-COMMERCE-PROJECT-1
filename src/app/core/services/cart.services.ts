import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';
import { UserService } from './userservice.service';
import { OrderService } from './order.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItems: any[] = [];
  private cartSubject = new BehaviorSubject<any[]>([]);
  cart$ = this.cartSubject.asObservable();

  constructor(
    private userService: UserService,
    private auth: AuthService,
    private orderService: OrderService,
    private toastr: ToastrService,
    private router: Router
  ) {
    const user = this.auth.getCurrentUser();
    if (user && user.id) {
      this.loadUserCart(user.id);
    }
  }

  /** ✅ Load user's cart */
  loadUserCart(userId: string | number) {
    this.userService.getUserById(userId).subscribe({
      next: (user) => {
        this.cartItems = user.cart || [];
        this.cartSubject.next(this.cartItems);
      },
      error: (err) => console.error('Failed to load cart:', err),
    });
  }

  getCart() {
    return this.cartItems;
  }

  addToCart(product: any) {
    const existing = this.cartItems.find((item) => item.id === product.id);
    if (existing) existing.quantity += 1;
    else this.cartItems.push({ ...product, quantity: 1 });
    this.updateUserCart();
  }

  removeFromCart(productId: number) {
    this.cartItems = this.cartItems.filter((item) => item.id !== productId);
    this.updateUserCart();
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.cartItems.find((p) => p.id === productId);
    if (item && quantity > 0) item.quantity = quantity;
    this.updateUserCart();
  }

  clearCart() {
    this.cartItems = [];
    this.updateUserCart();
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  /** 🔁 Sync cart to backend */
  private updateUserCart() {
    const user = this.auth.getCurrentUser();
    if (user && user.id) {
      this.userService.updateCart(user.id, this.cartItems).subscribe({
        next: () => this.cartSubject.next(this.cartItems),
        error: (err) => console.error('Failed to update cart:', err),
      });
    }
  }

  /** ✅ Place Order */
  placeOrder() {
    const user = this.auth.getCurrentUser();
    if (!user) {
      this.toastr.error('Please log in to place an order');
      return;
    }

    if (this.cartItems.length === 0) {
      this.toastr.error('Your cart is empty');
      return;
    }

    const order = {
      userId: Number(user.id) ,
      items: this.cartItems,
      totalAmount: this.getTotal(),
      orderDate: new Date().toISOString(),
      status: 'Placed',
    };

    // 1️⃣ Save order in /orders collection
    this.orderService.placeOrder(order).subscribe({
      next: (res) => {
        // 2️⃣ Attach order to user’s record
        this.userService.addOrder(user.id, res).subscribe({
          next: () => {
            this.clearCart();
            this.toastr.success('Order placed successfully!');
            this.router.navigate(['/orders']);
          },
          error: () => this.toastr.error('Failed to save order to user.'),
        });
      },
      error: () => this.toastr.error('Failed to place order. Try again.'),
    });
  }
}
