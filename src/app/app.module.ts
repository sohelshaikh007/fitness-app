import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';

import { ContactComponent } from './contact/contact.component';
import { NavbarComponent } from './navbar/navbar.component';
import { Page404Component } from './page404/page404.component';


import { DetailproductComponent } from './detailproduct/detailproduct.component';

import { BuyComponent } from './buy/buy.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductComponent } from './product/product.component';
import { CardioComponent } from './cardio/cardio.component';
import { CartComponent } from './cart/cart.component';
import { ProfileComponent } from './profile/profile.component';
import { HttpClientModule } from '@angular/common/http';
import { CheckoutComponent } from './checkout/checkout.component';
import { GymComponent } from './gym/gym.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
  
    ContactComponent,
    NavbarComponent,
    Page404Component,
    
   
    DetailproductComponent,
    
    BuyComponent,
    ProductComponent,
    CardioComponent,
    CartComponent,
    ProfileComponent,
    CheckoutComponent,
    GymComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule, 
    HttpClientModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
