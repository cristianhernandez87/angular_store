export interface ProductCardModel {
    id?: number | string;
    name: string;
    price: number;
    category: string;
    imageUrl: string;
    description: string;
    isActive: boolean;
}