import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  // 🔹 Get all products
  getProducts() {
    return this.http.get<any[]>(this.url);
  }

  // 🔹 Get single product by ID (for detail page)
  getProductById(id: number | string) {
    return this.http.get<any>(`${this.url}/${id}`);
  }
}
