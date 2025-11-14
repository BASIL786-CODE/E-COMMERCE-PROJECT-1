import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { LoginComponent } from './user-login/login/login.component';
import { SignupComponent } from './user-register/signup/signup.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';




@NgModule({
  declarations: [
 LoginComponent,
 SignupComponent
  
  ],
  imports: [
   CommonModule,
   FormsModule,
   ReactiveFormsModule,
   RouterModule
   
  ],
  providers: [],
 
})
export class UserModule { }
