import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { productModule } from './product/product.module';
import { AdminModule } from './admin/admin.module';
import { ProductComponent } from './product/product-list/product/product.component';
import { ProductCardComponent } from '../shared/product-card/product-card.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';







@NgModule({
  declarations: [


  
  
   
  
  
  ],
  imports: [
   CommonModule,
   FormsModule,
   RouterModule,
   
  
  ],
  exports:[],
  providers: [],
 
})
export class featureModule { }
