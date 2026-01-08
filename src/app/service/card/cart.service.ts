import { Injectable, signal, computed, effect } from '@angular/core';
import { ProductCardModel } from '../../models/product-card.model';

export interface CartItem {
  product: ProductCardModel;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  private cartKey = 'my_app_cart';
  private cartItems = signal<CartItem[]>([]);
  readonly cart = this.cartItems.asReadonly();

  totalItems = computed(() => this.cartItems().reduce((acc, item) => acc + item.quantity, 0));
  totalPrice = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  });

  constructor() {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem(this.cartKey);
      if (savedCart) {
        this.cartItems.set(JSON.parse(savedCart));
      }
    }

    effect(() => {
      const items = this.cartItems();
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.cartKey, JSON.stringify(items));
        console.log('Carrito guardado en LocalStorage');
      }
    });
  }

  addToCart(product: ProductCardModel, quantity: number = 1) {
    this.cartItems.update(items => {
      const existingItem = items.find(item => item.product.id === product.id);

      if (existingItem) {
        return items.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      } else {
        return [...items, { product, quantity }];
      }
    });
  }

  updateQuantity(index: number, newQuantity: number) {
    this.cartItems.update(items => 
      items.map((item, i) => i === index ? { ...item, quantity: newQuantity } : item)
    );
  }

  getItems() {
    return this.cartItems.asReadonly();
  }

  clearCart() {
    this.cartItems.set([]);
  }
  
  removeItem(index: number) {
    this.cartItems.update(items => items.filter((_, i) => i !== index));
  }
}