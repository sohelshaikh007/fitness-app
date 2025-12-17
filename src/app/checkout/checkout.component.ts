import { Component, OnInit } from '@angular/core';
import { CartService } from '../service/cart.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {

  cartItems: any[] = [];
  totalAmount = 0;
  billingData!: FormGroup;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {

    this.billingData = new FormGroup({
      username: new FormControl('', Validators.required),

      email: new FormControl('', [
        Validators.required,
        Validators.email
      ]),

      phone: new FormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]),

      city: new FormControl('', Validators.required),

      address: new FormControl('', Validators.required)
    });

    this.cartItems = this.cartService.getCartItems();
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalAmount = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
      
    );
  
  }

  placeOrder(): void {

    if (this.billingData.invalid) {
      this.billingData.markAllAsTouched();
      return;
    }

    alert('Payment Successful! 💪🔥');

    console.log('Order Details:', this.billingData.value);

    this.cartService.clearCart();
    this.billingData.reset();
  }
}
