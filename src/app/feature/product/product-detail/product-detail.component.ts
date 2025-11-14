import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from'../../../core/services/product.service'
import { CartService } from '../../../core/services/cart.services';
import { WishlistService } from '../../../core/services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  product: any;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private toastr: ToastrService,
    private router:Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productService.getProductById(id).subscribe((data) => {
        this.product = data;
      });
    }
  }
onBuyNow() {
    this.cartService.addToCart(this.product);
    this.toastr.info('Proceeding to checkout', 'Buy Now');
    this.router.navigate(['/checkout']); 
  }
  addToCart(product: any) {
    this.cartService.addToCart(product);
    this.toastr.success('Added to cart', 'Success');
  }

  toggleWishlist(product: any) {
    if (this.isInWishlist(product.id)) {
      this.wishlistService.removeFromWishlist(product.id);
      this.toastr.info('Removed from wishlist', 'Info');
    } else {
      this.wishlistService.addToWishlist(product);
      this.toastr.success('Added to wishlist', 'Success');
    }
  }

  isInWishlist(id: string): boolean {
    return this.wishlistService.isInWishlist(id);
  }
}
