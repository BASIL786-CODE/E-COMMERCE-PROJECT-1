import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-manage-products',
  templateUrl: './manage-products.component.html',

})
export class ManageProductsComponent implements OnInit {

  products: any[] = [];
  apiUrl = 'http://localhost:3000/products';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.toastr.error('Failed to load products');
      }
    });
  }

  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.toastr.success('Product deleted successfully');
          this.loadProducts();
        },
        error: (err) => {
          console.error('Error deleting product', err);
          this.toastr.error('Failed to delete product');
        }
      });
    }
  }

  editProduct(id: number): void {
    this.router.navigate(['/edit-product', id]);
  }

  addProduct(): void {
    this.router.navigate(['/add-product']);
  }
}
