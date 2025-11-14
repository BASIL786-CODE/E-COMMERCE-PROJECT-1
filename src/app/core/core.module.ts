import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NotfoundComponent } from './notfound/notfound/notfound.component';
import { HomeComponent } from './homepage/home/home.component';
import { RouterModule } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [
  NotfoundComponent,
  HomeComponent,
 
  
  ],
  imports: [
   RouterModule,
   FormsModule,CommonModule,
   HttpClientModule
  ],
  providers: [],
 
})
export class coreModule { }
