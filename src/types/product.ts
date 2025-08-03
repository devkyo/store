import { Config } from './config';

export interface Category {
    id: number;
    name: string;
    image: string;
}

export interface Product {
    id: number;
    cant: number;
    name: string;
    status: string;
    image: string;
    category: string;
    price: number;
    codigo1: string;
}

export type ProductContexType = {
    products: Product[];
    categories: Category[];
    config: Config | null;
}