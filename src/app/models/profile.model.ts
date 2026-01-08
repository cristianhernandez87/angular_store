export interface ProfileModel {
    uid: string;
    email: string;
    name: string;
    phone: string;
    address: string;
    role: 'admin' | 'customer'; 
    createdAt?: Date; 
}