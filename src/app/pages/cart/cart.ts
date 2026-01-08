import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CartService } from '../../service/card/cart.service';
import { CommonModule } from '@angular/common';
import { CounterComponent } from '../../components/counter/counter';
import { ProductCardModel } from '../../models/product-card.model';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule, 
    CounterComponent, 
    RouterLink,
    CurrencyPipe, 
    TitleCasePipe
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  
  cartService = inject(CartService);
  private router = inject(Router);
  
  cartItems = this.cartService.getItems();
  total = this.cartService.totalPrice;

  removeItem(index: number) {
    this.cartService.removeItem(index);
  }

  updateItemQuantity(index: number, newQty: number) {
    this.cartService.updateQuantity(index, newQty);
  }

  showProductDetail(product: ProductCardModel) {
    if (product.id) {
      this.router.navigate(['/product', product.id]);
    }
  }

  cleanCart() {
    this.cartService.clearCart();
  }
}