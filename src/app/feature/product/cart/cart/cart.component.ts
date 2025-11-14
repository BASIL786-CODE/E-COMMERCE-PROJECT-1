import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/core/services/cart.services';
import { OrderService } from 'src/app/core/services/order.service';
import { UserService } from 'src/app/core/services/userservice.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
 
})
export class CartComponent {
cartItems:any[]=[];
total=0
  userId: any;
constructor(private cartservice:CartService,private orderService: OrderService,
    private router: Router,
    private toastr: ToastrService,
  private userService:UserService){}
ngOnInit(){
  this.cartservice.cart$.subscribe((items)=>{
    this.cartItems=items
    this.total=this.cartservice.getTotal()
     this.userService.getUserById(this.userId).subscribe(user => {
    this.cartItems = user.cart||[]})
  })
}
removeItem(id:number){
  this.cartservice.removeFromCart(id)
}
updateQuantity(item: any, event: any) {
    const quantity = +event.target.value;
    this.cartservice.updateQuantity(item.id, quantity);
    this.toastr.warning('Cart cleared!');
  }
   clearCart() {
    this.cartservice.clearCart();
  }
  placeOrder(){
    if(this.cartItems.length ===0){
      this.toastr.error('Your Cart is Empty')
      return
    }
    const order = {
      userId: this.userId,
      items: this.cartItems,
      totalAmount: this.total,
      orderDate: new Date().toISOString(),
      status: 'Placed'
    };
    this.orderService.placeOrder(order).subscribe({
      next: (res) => {
        this.toastr.success('Order placed successfully!');
        this.cartservice.clearCart();
        this.router.navigate(['/orders']);
       
      },
      error: () => this.toastr.error('Failed to place order. Please try again.')
    });
  }
  }

