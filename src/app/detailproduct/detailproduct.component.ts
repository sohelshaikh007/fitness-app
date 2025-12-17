import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../service/product.service';
import { CartService } from '../service/cart.service';

@Component({
  selector: 'app-detailproduct',
  templateUrl: './detailproduct.component.html',
  styleUrls: ['./detailproduct.component.css'],
})
export class DetailproductComponent implements OnInit {

  count: number = 1;
  maximum = false;
  minimum = false;
  dummyData: any;

  constructor(
    private activeRoute: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService   // ✅ CORRECT SERVICE
  ) {}

  ngOnInit(): void {
    this.activeRoute.params.subscribe(params => {
      this.getProductById(params['id']);
    });
  }

  // ✅ Product fetch via service
  getProductById(id: any) {
    this.productService.getProductById(id).subscribe({
      next: data => {
        this.dummyData = data;
      },
      error: err => {
        console.log(err);
      }
    });
  }

  increase() {
    if (this.count < 10) {
      this.count++;
      this.maximum = false;
    } else {
      this.maximum = true;
    }
  }

  decrease() {
    if (this.count > 1) {
      this.count--;
      this.minimum = false;
    } else {
      this.minimum = true;
    }
  }

  // 🔥 ADD TO CART (FIXED)
  addToCart() {
    const cartProduct = {
      ...this.dummyData,
      quantity: this.count   // ✅ SAME NAME AS CART
    };

    console.log('Adding from detail page:', cartProduct);

    this.cartService.addToCart(cartProduct); // ✅ FIX
  }
}
