import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/core/services/product.service';
import { CartService } from '../../services/cart.services';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  trendingProducts: any[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.loadTrendingProducts();
  }

  /** 🔹 Get a few featured products */
  loadTrendingProducts() {
    this.productService.getProducts().subscribe((products) => {
      this.trendingProducts = products.slice(0, 4); // show top 4
    });
  }

  /** 🔹 Add to cart */
  addToCart(product: any) {
    this.cartService.addToCart(product);
  }
}
