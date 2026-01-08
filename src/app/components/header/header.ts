import { Component, inject } from '@angular/core';
import { ComponentMainMenu } from "../main-menu/main-menu";
import { CartService } from '../../service/card/cart.service';
import { CommonModule } from '@angular/common';
import { AuthService } from 'src/app/service/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ComponentMainMenu, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class ComponentHeader {

  cartService = inject(CartService);
  authService = inject(AuthService); // Inyectamos Auth
  router = inject(Router);

  // Exponemos el observable del usuario directamente
  user$ = this.authService.user$;

  // Función que el hijo llamará cuando den click en Logout
  async handleLogout() {
    await this.authService.logout();
    this.router.navigate(['/']); // O '/login'
  }
  
}
