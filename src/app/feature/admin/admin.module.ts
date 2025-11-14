import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';



import { DashboardComponent } from './dashboard/dashboard.component';
import { ManageUsersComponent } from './manage-users/manage-users.component';
import { ManageProductsComponent } from './manage-products/manage-products.component';

import { NgChartsModule } from 'ng2-charts';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AddProductComponent } from './manage-products/add-product/add-product.component';
import { EditProductsComponent } from './manage-products/edit-products/edit-products.component';
import { ManageOrdersComponent } from './manage-orders/manage-orders.component';

@NgModule({
  declarations: [
   
    DashboardComponent,
    ManageUsersComponent,
    ManageProductsComponent,
  
    AddProductComponent,
    EditProductsComponent,
    ManageOrdersComponent
  ],
  imports: [
    CommonModule,
   NgChartsModule,
   FormsModule,
   RouterModule,
   ReactiveFormsModule
  ]
})
export class AdminModule { }
