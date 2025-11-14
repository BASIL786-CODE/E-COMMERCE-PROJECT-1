import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from 'src/app/core/services/cart.services';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
 
})
export class ProductCardComponent {
 @Input() product: any;
  @Output() toggleWishlist = new EventEmitter<any>();
   constructor(
    private cartService: CartService,
    private toastr: ToastrService,
    private router: Router
  ) {}
   onAddToCart() {
    this.cartService.addToCart(this.product);
    this.toastr.success('Added to Cart', 'Success');
  }
  onBuyNow() {
    this.cartService.addToCart(this.product);
    this.toastr.info('Proceeding to checkout', 'Buy Now');
    this.router.navigate(['/checkout']); 
  }
   onToggleWishlist() {
    this.toggleWishlist.emit(this.product);
  }
}
