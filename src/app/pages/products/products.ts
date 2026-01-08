import { Component, inject, OnInit } from '@angular/core';
import { AddNewProductComponent } from "../../components/add-new-product/add-new-product";
import { ComponentProductCard } from '../../components/product-card/product-card';
import { ProductCardModel } from '../../models/product-card.model';
import { ProductCardService } from '../../service/product-card/product-card.service';
import { CartService } from '../../service/card/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [AddNewProductComponent, ComponentProductCard ],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class ProductsComponent implements OnInit {

  public productService = inject(ProductCardService);
  private cartService = inject(CartService);
  private router = inject(Router);

  selectedProductForEdit: ProductCardModel | null = null;

  ngOnInit(): void {
    this.productService.loadProducts();
  }

  handleAddProduct(newProduct: ProductCardModel) {
    this.productService.createProduct(newProduct).subscribe({
      next: () => {
        alert('Producto creado con éxito (Simulación)');
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Error al guardar');
      }
    });
  }

  addToCart(event: { product: ProductCardModel, quantity: number }) {
    this.cartService.addToCart(event.product, event.quantity);
  }

  showProductDetail(product: ProductCardModel) {
    if (product.id) {
      this.router.navigate(['/product', product.id]);
    }
  }

  handleSaveProduct(product: ProductCardModel) {
    if (product.id) {
      this.productService.updateProduct(product);
      alert('Producto actualizado con éxito');
    } else {
      this.productService.createProduct(product).subscribe({
        next: () => {
          alert('Producto creado con éxito');
        },
        error: (err) => {
          console.error(err);
          alert('Error al guardar');
        }
      });
    }
    
    this.selectedProductForEdit = null;
  }

  deleteProduct(product: ProductCardModel) {
    // Confirmación simple (opcional)
    const confirmDelete = confirm(`¿Estás seguro de eliminar ${product.name}?`);
    
    if (confirmDelete && product.id) {
      this.productService.deleteProduct(product.id);
    }
  }

  onEditProduct(product: ProductCardModel) {
    this.selectedProductForEdit = product;
    // Opcional: Hacer scroll hacia abajo donde está el formulario
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
}
