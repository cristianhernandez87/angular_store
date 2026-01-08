import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';

// Si tuvieras un servicio de notificaciones (Toastr, SweetAlert), lo inyectarías aquí.
// Por ahora usaremos console.error y alert (para demo).

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      
      let errorMessage = '';

      if (error.error instanceof ErrorEvent) {
        // Error del lado del cliente (ej: red)
        errorMessage = `Error de cliente: ${error.error.message}`;
      } else {
        // Error del lado del servidor (ej: 500, 404, 401)
        errorMessage = `Error de servidor: Código ${error.status}\nMensaje: ${error.message}`;
        
        // Lógica Senior: Manejo específico de códigos
        if (error.status === 401) {
          console.warn('⚠️ Token vencido o no autorizado. Redirigiendo al login...');
          // Aquí inyectarías el Router y harías navigate(['/login'])
        }
      }

      console.error('🚨 INTERCEPTADO:', errorMessage);
      // alert(errorMessage); // Descomenta para ver la alerta visual

      // Propagamos el error para que el componente también se entere si quiere
      return throwError(() => new Error(errorMessage));
    })
  );
};