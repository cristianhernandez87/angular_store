import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../service/auth/auth.service';
import { map, take, tap } from 'rxjs/operators';

export const authGuard: CanActivateFn = (route, state) => {
  // 1. Inyectamos dependencias (Patrón moderno sin constructor)
  const authService = inject(AuthService);
  const router = inject(Router);

  // 2. Retornamos un Observable booleano
  return authService.user$.pipe(
    take(1), // Tomamos solo el primer valor y cerramos la suscripción (optimización)
    map(user => !!user), // Convertimos el objeto usuario a true/false (!!user)
    tap(isLoggedIn => {
      // 3. Efecto secundario: Si no está logueado, lo pateamos al login
      if (!isLoggedIn) {
        console.log('⛔ Acceso denegado. Redirigiendo al login...');
        router.navigate(['/login']);
      }
    })
  );
};