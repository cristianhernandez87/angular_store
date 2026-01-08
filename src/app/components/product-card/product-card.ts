import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductCardModel } from '../../models/product-card.model';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { TruncatePipe } from '../../pipes/trucante.pipe';
import { CounterComponent } from '../counter/counter';


@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, TitleCasePipe, TruncatePipe, CounterComponent],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ComponentProductCard {

  @Input() product!: ProductCardModel;

  @Output() addToCartClicked = new EventEmitter<{product: ProductCardModel, quantity: number}>();
  @Output() showProductClicked = new EventEmitter<void>();
  @Output() deleteProductClicked = new EventEmitter<void>();
  @Output() editProductClicked = new EventEmitter<void>();

  currentQuantity = 1;

  get imageSrc(): string {
    return this.product.imageUrl || 'https://via.placeholder.com/150';
  }

  handleAddClick() {
    this.addToCartClicked.emit({ 
      product: this.product, 
      quantity: this.currentQuantity 
    });
    
    this.currentQuantity = 1;
  }
}
