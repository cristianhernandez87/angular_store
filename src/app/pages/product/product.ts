import { Component, computed, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { ProductCardService } from '../../service/product-card/product-card.service';
import { CartService } from '../../service/card/cart.service';
import { CounterComponent } from '../../components/counter/counter';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule, 
    CurrencyPipe, 
    TitleCasePipe, 
    RouterLink,
    CounterComponent],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class ProductComponent implements OnInit {

  private route = inject(ActivatedRoute); // Para leer la URL
  private productService = inject(ProductCardService);
  private cartService = inject(CartService);

  productId = signal<string | null>(null);
  currentQuantity = 1;

  // MAGIA: Este computed se re-ejecuta solo cuando 'products' del servicio cambie
  product = computed(() => {
    const id = this.productId();
    const products = this.productService.products(); // Escuchamos la lista
    
    // Buscamos comparando como String para evitar errores
    return products.find(p => String(p.id) === String(id));
  });

  // Loading es true mientras no tengamos producto NI lista de productos
  loading = computed(() => {
    return !this.product() && this.productService.products().length === 0;
  });

  ngOnInit(): void {
    // 1. Obtener ID de la URL (sin convertir a Number)
    const id = this.route.snapshot.paramMap.get('id');
    this.productId.set(id);

    // 2. Asegurar que los datos se carguen
    this.productService.loadProducts();
  }

  addToCart() {
    const currentProduct = this.product();
    
    if (currentProduct) {
      this.cartService.addToCart(currentProduct, this.currentQuantity);
      this.currentQuantity = 1; 
    }
  }
}