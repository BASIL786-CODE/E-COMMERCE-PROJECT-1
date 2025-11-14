import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './feature/userlogin/user-login/login/login.component';
import { SignupComponent } from './feature/userlogin/user-register/signup/signup.component';
import { ProductComponent } from './feature/product/product-list/product/product.component';
import { CartComponent } from './feature/product/cart/cart/cart.component';
import { AuthGuard } from './core/guards/auth.guard';
import { OrderComponent } from './feature/product/order/order/order.component';
import { HomeComponent } from './core/homepage/home/home.component';
import { WishlistComponent } from './feature/product/wishlist/wishlist/wishlist.component';
import { CheckoutComponent } from './feature/product/checkout/checkout/checkout.component';
import { ProductDetailComponent } from './feature/product/product-detail/product-detail.component';
import { ProfileComponent } from './shared/profile/profile.component';

import { AdminGuard } from './core/guards/admin.guard';
import { DashboardComponent } from './feature/admin/dashboard/dashboard.component';
import { ManageUsersComponent } from './feature/admin/manage-users/manage-users.component';
import { ManageProductsComponent } from './feature/admin/manage-products/manage-products.component';

import { AddProductComponent } from './feature/admin/manage-products/add-product/add-product.component';
import { EditProductsComponent } from './feature/admin/manage-products/edit-products/edit-products.component';
import { ManageOrdersComponent } from './feature/admin/manage-orders/manage-orders.component';



const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
   {path:'home', component:HomeComponent},
  {path:'login',component:LoginComponent},
  {path:'signup',component:SignupComponent},
  {path:'products',component:ProductComponent, },
  { path: 'cart', component: CartComponent, canActivate:[AuthGuard]},
  { path: 'orders', component: OrderComponent,canActivate:[AuthGuard]},
  { path: 'wishlist', component: WishlistComponent,canActivate:[AuthGuard]},
  { path: 'checkout', component: CheckoutComponent,canActivate:[AuthGuard]},
  {
  path: 'product/:id',
  component: ProductDetailComponent
},
 { path: 'profile', component: ProfileComponent,canActivate:[AuthGuard] },
 { path: 'overview', component: DashboardComponent, canActivate: [AdminGuard] },
  { path: 'users', component: ManageUsersComponent, canActivate: [AdminGuard] },
  { path: 'product', component: ManageProductsComponent, canActivate: [AdminGuard] },
  { path: 'order', component: ManageOrdersComponent, canActivate: [AdminGuard] },
 
  {path:'add-product',component:AddProductComponent,canActivate: [AdminGuard]},
  {path:'edit-product/:id',component:EditProductsComponent,canActivate: [AdminGuard]}
 


     
   

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
