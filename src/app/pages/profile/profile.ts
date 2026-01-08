import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../service/auth/auth.service';
import { ProfileModel } from '../../models/profile.model';
import { FormsModule } from '@angular/forms';
import { Firestore, doc, getDoc, updateDoc } from '@angular/fire/firestore';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-profile',
  imports: [
    CommonModule, 
    FormsModule 
  ],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {

  currentUser: ProfileModel | null = null;
  loading: boolean = true; 
  isEditing: boolean = false;

  constructor(
    private authService: AuthService,
    private firestore: Firestore,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.authService.user$.subscribe(async (authUser) => {
      
      if (authUser) {
        this.loading = true;
        const docRef = doc(this.firestore, 'users', authUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data() as ProfileModel;
          this.currentUser = {
            ...data, 
            uid: authUser.uid,
            email: authUser.email || data.email,
          };
          name: data.name || authUser.displayName || 'Usuario', 
          
          console.log('✅ Datos traídos de Firestore:', this.currentUser);
        } else {
          console.log('⚠️ El usuario está logueado, pero no tiene datos en la colección "users"');
        }
      } else {
        this.currentUser = null;
      }
      
      this.loading = false;
    });
  }

  async logout() {
    try {
      await this.authService.logout();
      this.router.navigate(['/']); 
      
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  async saveProfile() {
    if (!this.currentUser) return;

    try {
      this.loading = true;
      
      // Referencia al documento del usuario
      const docRef = doc(this.firestore, 'users', this.currentUser.uid);
      
      // Actualizamos SOLO los datos que queremos permitir editar
      await updateDoc(docRef, {
        name: this.currentUser.name,
        phone: this.currentUser.phone,
        address: this.currentUser.address
      });

      this.isEditing = false; // Salir del modo edición
      alert('✅ Perfil actualizado correctamente'); // Feedback simple
      
    } catch (error) {
      console.error('Error al actualizar:', error);
      alert('❌ Error al guardar los cambios');
    } finally {
      this.loading = false;
    }
  }
}