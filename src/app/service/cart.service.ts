import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: any[] = [];
  cart$ = new BehaviorSubject<any[]>(this.cartItems);

  addToCart(product: any) {

    const existing = this.cartItems.find(
      item => item.id === product.id
    );

    if (existing) {
      if (existing.quantity < 10) {
        existing.quantity++;
      }
    } else {
      this.cartItems.push({
        id: product.id,
        brand: product.brand,
        rating: product.rating,
        bougth: product.bougth,
        price: Number(product.price),
        image: product.imgsrc,
        quantity: 1
      });

    }

    this.cart$.next(this.cartItems);
  }

  increaseQty(item: any) {
    if (item.quantity < 10) {
      item.quantity++;
      this.cart$.next(this.cartItems);
    }
  }

  decreaseQty(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.cart$.next(this.cartItems);
    }
  }

  removeItem(item: any) {
    this.cartItems = this.cartItems.filter(
      p => p.id !== item.id
    );
    this.cart$.next(this.cartItems);
  }

  getTotal(): number {
    return this.cartItems.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
  }

  getCartItems() {
    return this.cartItems;
  }

  clearCart() {
    this.cartItems = [];
    this.cart$.next(this.cartItems);
  }
}

