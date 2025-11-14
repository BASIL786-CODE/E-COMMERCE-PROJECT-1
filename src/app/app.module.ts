import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { coreModule } from './core/core.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './feature/userlogin/user-login/login/login.component';
import { SignupComponent } from './feature/userlogin/user-register/signup/signup.component';
import { HttpClientModule } from '@angular/common/http';
import { ToastrModule } from 'ngx-toastr';
import { ProductComponent } from './feature/product/product-list/product/product.component';
import { productModule } from './feature/product/product.module';
import { UserModule } from './feature/userlogin/user.module';
import { sharedModule } from './shared/shared.module';
import { CommonModule } from '@angular/common';
import { featureModule } from './feature/feature.module';
import { AdminModule } from './feature/admin/admin.module';




@NgModule({
  declarations: [
    AppComponent,
    
    
   
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    coreModule,
    CommonModule,
    productModule,
    UserModule,
    sharedModule,
    ReactiveFormsModule,
    HttpClientModule,
    FormsModule,
    AdminModule,
    featureModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      timeOut:3000,
      positionClass:'toast-top-right',
      preventDuplicates:true,
      progressBar:true

    })
     
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
