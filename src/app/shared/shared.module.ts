import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NavbarComponent } from './navbar/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductCardComponent } from './product-card/product-card.component';
import { ProfileComponent } from './profile/profile.component';




@NgModule({
  declarations: [
  NavbarComponent,
  ProductCardComponent,
  ProfileComponent
  
  ],
  imports: [
   CommonModule,
   FormsModule,
   RouterModule
  ],
  exports:[NavbarComponent,ProductCardComponent],
  providers: [],
 
})
export class sharedModule { }
