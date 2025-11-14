import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from 'src/app/core/services/cart.services';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cartItems: any[] = [];
  total = 0;
  currentUser: any;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private toastr: ToastrService,
    private router: Router,
    private orderService:OrderService
  ) {}

  ngOnInit(): void {
    
    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      payment: ['cod', Validators.required],
    });

    
    this.cartItems = this.cartService.getCart();
    this.calculateTotal();

    
    this.cartService.cart$.subscribe((items) => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  calculateTotal() {
    this.total = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  
  placeOrder() {
    if (this.checkoutForm.invalid ) {
      this.toastr.error('Please complete all fields .');
      return;
    }

    const orderData = {
      id: Date.now(),
      userId: this.currentUser?.id, 
      userDetails: this.checkoutForm.value,
      items: this.cartItems,
      totalAmount: this.total,
      orderDate: new Date().toISOString(),
      status:'placed'
    };

    this.orderService.placeOrder(orderData).subscribe({
      next: (res) => {
        this.toastr.success('Order placed successfully!');
        console.log('Order saved:', res);
      },
      error: (err) => {
        this.toastr.error('Failed to place order.');
        console.error(err);
      }
    });
  }
}