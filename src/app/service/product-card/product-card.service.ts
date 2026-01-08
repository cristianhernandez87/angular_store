import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from, map, of, tap } from 'rxjs';
import { ProductCardModel } from '../../models/product-card.model';
import { v4 as uuidv4 } from 'uuid';

import { 
  Firestore, 
  collection, 
  collectionData, 
  doc, 
  setDoc, 
  deleteDoc, 
  updateDoc,
  docData 
} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class ProductCardService {
  
  private firestore = inject(Firestore);
  private http = inject(HttpClient);
  private productsCollection = collection(this.firestore, 'products');

  products = signal<ProductCardModel[]>([]);

  constructor() {
    // 2. ESCUCHA EN TIEMPO REAL (Magia de Firebase)
    // En cuanto algo cambie en la nube, se actualiza el signal automáticamente
    this.listenToProducts();
  }

  private listenToProducts() {
    // collectionData devuelve un Observable con el array de datos
    (collectionData(this.productsCollection, { idField: 'id' }) as Observable<ProductCardModel[]>)
      .subscribe({
        next: (data) => {
          console.log('Datos recibidos de Firestore:', data);
          this.products.set(data);
        },
        error: (err) => console.error('Error leyendo Firestore:', err)
      });
  }

  // OBTENER UN SOLO PRODUCTO
  getProductById(id: number | string): Observable<ProductCardModel | undefined> {
    // Opción A: Buscar en el signal local (Más rápido si ya cargó la lista)
    // const found = this.products().find(p => String(p.id) === String(id));
    // return of(found);

    // Opción B: Pedirlo a Firebase (Mejor si entras directo por URL)
    const docRef = doc(this.firestore, 'products', String(id));
    return docData(docRef, { idField: 'id' }) as Observable<ProductCardModel>;
  }

  // CREAR
  createProduct(product: ProductCardModel): Observable<void> {
    const id = uuidv4(); // Generamos ID único
    const newProduct = { ...product, id: id };
    
    // Usamos setDoc para especificar nosotros el ID del documento
    const docRef = doc(this.firestore, 'products', id);
    return from(setDoc(docRef, newProduct)); 
  }

  // ELIMINAR
  deleteProduct(id: number | string): Promise<void> {
    const docRef = doc(this.firestore, 'products', String(id));
    return deleteDoc(docRef);
  }

  // ACTUALIZAR
  updateProduct(product: ProductCardModel): Promise<void> {
    const docRef = doc(this.firestore, 'products', String(product.id));
    // Actualizamos los datos
    return updateDoc(docRef, { ...product });
  }
  // --- SOLO PARA DESARROLLO: CARGAR DATOS INICIALES ---
  loadProducts() {
     // Ya no hace nada porque el constructor escucha automáticamente,
     // pero lo dejamos vacío para no romper el componente si lo llama.
  }
  
}
