import { Injectable, inject, signal } from '@angular/core';
import { 
  Auth, 
  authState, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  user, 
  User, 
  UserCredential
} from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc, docData } from '@angular/fire/firestore';
import { Observable, Subscription } from 'rxjs';
import { ProfileModel } from '../../models/profile.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  public readonly user$: Observable<User | null>;
  
  constructor() {
    this.user$ = authState(this.auth);
  }

  getUserProfile(uid: string): Observable<ProfileModel | undefined> {
    const userDocRef = doc(this.firestore, 'users', uid);
    return docData(userDocRef) as Observable<ProfileModel>;
  }

  // 1. REGISTRO
  async register(email: string, pass: string, extraData: { name: string, phone: string, address: string }): Promise<void> {
    const credential: UserCredential = await createUserWithEmailAndPassword(this.auth, email, pass);
    const uid = credential.user.uid;

    const userDocRef = doc(this.firestore, 'users', uid);
    await setDoc(userDocRef, { 
      uid: uid,
      email: email,
      ...extraData,
      role: 'customer',
      createdAt: new Date()
    });
  }

  // 2. LOGIN
  login(email: string, pass: string): Promise<UserCredential> {
    return signInWithEmailAndPassword(this.auth, email, pass);
  }

  // 3. LOGOUT
  logout(): Promise<void> {
    return signOut(this.auth);
  }

  get currentUser(): User | null {
    return this.auth.currentUser;
  }

}