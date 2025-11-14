import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ProductComponent } from './product-list/product/product.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CartComponent } from './cart/cart/cart.component';
import { CommonModule } from '@angular/common';
import { OrderComponent } from './order/order/order.component';
import { WishlistComponent } from './wishlist/wishlist/wishlist.component';
import { CheckoutComponent } from './checkout/checkout/checkout.component';
import { sharedModule } from "src/app/shared/shared.module";
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from "src/app/app-routing.module";
import { RouterModule } from '@angular/router';




@NgModule({
  declarations: [
  ProductComponent,
  CartComponent,
  OrderComponent,
  WishlistComponent,
  CheckoutComponent,
  ProductDetailComponent
  
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    
    HttpClientModule,
    AppRoutingModule,
    RouterModule
],
  providers: [],
 
})
export class productModule { }
