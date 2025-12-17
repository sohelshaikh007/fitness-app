import { Component, OnInit } from '@angular/core';
import { CartService } from '../service/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
    });
  }

  increase(item: any) {
    this.cartService.increaseQty(item);
  }

  decrease(item: any) {
    this.cartService.decreaseQty(item);
  }

  remove(item: any) {
    this.cartService.removeItem(item);
  }

  getTotal() {
    return this.cartService.getTotal();
  }
}
