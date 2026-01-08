import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isRegisterMode = false;
  errorMessage = '';

  form = this.fb.group({
    name: [''],     
    address: [''],  
    phone: [''],    
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  async onSubmit() {
    // 1. Si el formulario no es válido, no hacemos nada
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // 2. Obtenemos TODOS los valores del formulario
    const { email, password, name, address, phone } = this.form.getRawValue();
    this.errorMessage = '';

    try {
      if (this.isRegisterMode) {
        
        // Validación extra: Asegurarnos que llenó los datos personales
        if (!name || !address || !phone) {
          this.errorMessage = 'Por favor completa nombre, dirección y teléfono.';
          return;
        }

        // AQUÍ ESTABA EL ERROR: Ahora pasamos el 3er argumento (extraData)
        await this.authService.register(email!, password!, {
          name: name,
          address: address,
          phone: phone
        });
        
        alert('¡Cuenta creada con éxito!');

      } else {
        // --- MODO LOGIN ---
        // Aquí solo necesitamos email y password
        await this.authService.login(email!, password!);
      }
      
      // Si todo sale bien, redirigimos al perfil
      this.router.navigate(['/profile']);
      
    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/email-already-in-use') {
        this.errorMessage = 'Este correo ya está registrado.';
      } else if (error.code === 'auth/invalid-credential') {
        this.errorMessage = 'Correo o contraseña incorrectos.';
      } else {
        this.errorMessage = 'Ocurrió un error: ' + error.message;
      }
    }
  }

  toggleMode() {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
  }
}