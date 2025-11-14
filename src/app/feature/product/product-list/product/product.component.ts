import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from 'src/app/core/services/cart.services';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../../core/services/wishlist.service';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product.component.html',
})
export class ProductComponent implements OnInit {
  // ✅ Product Data
  products: any[] = [];
  filteredProducts: any[] = [];
  pagedProducts: any[] = [];

  // ✅ Filters
  categories: string[] = ['All'];
  selectedCategory = 'All';
  searchQuery = '';

  // ✅ Pagination
  currentPage = 1;
  pageSize = 6;  // number of products per page
  totalPages = 0;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private toastr: ToastrService,
    private wishlistService: WishlistService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  // ✅ Load products
  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = data;
        this.extractCategories();
        this.updatePagedProducts();
      },
      error: (err) => console.error('Error fetching products:', err),
    });
  }

  // ✅ Extract unique categories
  extractCategories(): void {
    const unique = Array.from(new Set(this.products.map((p) => p.category)));
    this.categories = ['All', ...unique];
  }

  // ✅ Category Change
  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.filterProducts();
  }

  // ✅ Search Change
  onSearch(): void {
    this.filterProducts();
  }

  // ✅ Filter Products
  private filterProducts(): void {
    this.filteredProducts = this.products.filter((p) => {
      const matchesCategory =
        this.selectedCategory === 'All' || p.category === this.selectedCategory;

      const matchesSearch = p.name
        .toLowerCase()
        .includes(this.searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    this.currentPage = 1; // reset page
    this.updatePagedProducts();
  }

  // ✅ Pagination Logic
  updatePagedProducts() {
    this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.pagedProducts = this.filteredProducts.slice(start, end);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagedProducts();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagedProducts();
    }
  }

  setPage(page: number) {
    this.currentPage = page;
    this.updatePagedProducts();
  }

  // ✅ Add to Cart
  addToCart(product: any): void {
    if (!this.authService.isLoggedIn()) {
      this.toastr.error('Please login to add products to cart', 'Access Denied');
      this.router.navigate(['/login']);
      return;
    }

    this.cartService.addToCart(product);
    this.toastr.success('Added to cart', 'Success');
  }

  // ✅ Wishlist Toggle
  toggleWishlist(product: any): void {
    if (!this.authService.isLoggedIn()) {
      this.toastr.error('Please login to manage your wishlist', 'Access Denied');
      this.router.navigate(['/login']);
      return;
    }

    if (product.inWishlist) {
      this.wishlistService.removeFromWishlist(product.id);
      this.toastr.info('Removed from Wishlist');
    } else {
      this.wishlistService.addToWishlist(product);
      this.toastr.success('Added to Wishlist');
    }

    product.inWishlist = !product.inWishlist;
  }

  // ✅ View Product
  viewProduct(product: any): void {
    this.router.navigate(['/product', product.id]);
  }
}
