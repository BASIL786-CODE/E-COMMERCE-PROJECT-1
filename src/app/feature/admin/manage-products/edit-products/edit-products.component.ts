import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from './../../../../core/services/product.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-products.component.html'
})
export class EditProductsComponent implements OnInit {
  productForm!: FormGroup;
  productId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private productService: ProductService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productId = +this.route.snapshot.paramMap.get('id')!;
    this.initForm();
    this.loadProduct();
  }

  initForm() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      brand: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      description: ['', Validators.required],
      image: ['', Validators.required]
    });
  }

  loadProduct() {
    this.productService.getProductById(this.productId.toString()).subscribe((data) => {
      this.productForm.patchValue(data);
    });
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.toastr.error('Please fill all fields correctly');
      return;
    }

    this.productService.updateProduct(this.productId, this.productForm.value).subscribe(() => {
      this.toastr.success('Product updated successfully');
      this.router.navigate(['/admin/products']);
    });
  }
}
