import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guards'; // Asegúrate que la ruta del archivo sea correcta

export const routes: Routes = [
  // --- RUTAS PÚBLICAS ---
  { 
    path: '', 
    title: 'Home - Mi Tienda',
    loadComponent: () => import('./pages/home/home').then(m => m.ComponentHome) 
  },
  { 
    path: 'about', 
    title: 'Sobre Nosotros',
    loadComponent: () => import('./pages/about/about').then(m => m.AboutComponent) 
  },
  { 
    path: 'contact', 
    title: 'Contáctanos',
    loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent) 
  },
  { 
    path: 'products', 
    title: 'Nuestros Productos',
    loadComponent: () => import('./pages/products/products').then(m => m.ProductsComponent) 
  },
  { 
    path: 'product/:id', 
    title: 'Detalle del Producto',
    loadComponent: () => import('./pages/product/product').then(m => m.ProductComponent) 
  },
  { 
    path: 'math', 
    title: 'Matemáticas',
    loadComponent: () => import('./pages/math/math').then(m => m.MathComponent) 
  },
  { 
    path: 'cart', 
    title: 'Mi Carrito',
    loadComponent: () => import('./pages/cart/cart').then(m => m.CartComponent) 
  },
  { 
    path: 'login', 
    title: 'Iniciar Sesión',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) 
  },

  // --- RUTAS PROTEGIDAS (Requieren Login) ---
  { 
    path: 'profile', 
    title: 'Mi Perfil',
    loadComponent: () => import('./pages/profile/profile').then(m => m.ProfileComponent),
    canActivate: [authGuard] // 🔒 CANDADO DE SEGURIDAD
  },
  { 
    path: 'dashboard', 
    title: 'Panel de Control',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [authGuard] // 🔒 CANDADO DE SEGURIDAD
  },

  // --- WILDCARD (Ruta Comodín) ---
  // Si escriben cualquier cosa rara (ej: localhost:4200/asdfg), redirigir al Home
  { 
    path: '**', 
    redirectTo: '', 
    pathMatch: 'full' 
  }
];