import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ComponentField } from "../../components/field/field";
import { ProductCardModel } from '../../models/product-card.model';

@Component({
  selector: 'app-add-new-product',
  standalone: true,
  imports: [ReactiveFormsModule, ComponentField],
  templateUrl: './add-new-product.html',
  styleUrl: './add-new-product.scss',
})
export class AddNewProductComponent implements OnChanges {
  
  @Input() productToEdit: ProductCardModel | null = null;
  @Output() productAdded = new EventEmitter<ProductCardModel>();
  
  categories = [
    { label: 'Electrónica', value: 'electronics' },
    { label: 'Ropa', value: 'clothing' },
    { label: 'Hogar', value: 'home' },
    { label: 'Deportes', value: 'sports' }
  ];

  productForm = new FormGroup({
    id: new FormControl<number | string | null>(null),
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
    price: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required, Validators.min(0.01)] }),
    category: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    imageUrl: new FormControl('', { nonNullable: true, }), 
    description: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(500)] }),
    isActive: new FormControl(true, { nonNullable: true }) 
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['productToEdit'] && this.productToEdit) {
      // "Parchamos" el formulario con los datos recibidos
      this.productForm.patchValue({
        id: this.productToEdit.id,
        name: this.productToEdit.name,
        price: this.productToEdit.price,
        category: this.productToEdit.category,
        imageUrl: this.productToEdit.imageUrl,
        description: this.productToEdit.description,
        isActive: this.productToEdit.isActive
      });
    }
  }
  

  saveProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched(); 
      return;
    }
    const formValue = this.productForm.getRawValue();

    const productToSave: ProductCardModel = {
      id: formValue.id ?? undefined,
      name: formValue.name,
      price: formValue.price,
      category: formValue.category,
      imageUrl: formValue.imageUrl,
      description: formValue.description,
      isActive: formValue.isActive
    };
    
    this.productAdded.emit(productToSave);
    
    // Limpiamos todo
    this.productForm.reset();
    this.productToEdit = null; // Salimos del modo edición visualmente
  }
}
