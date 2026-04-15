export interface Order {
    id: string;
    customer: string;
    date: string;
    products: string[];
    total: number;
    status: 'pending' | 'delivering' | 'completed' | 'cancelled';
}

export interface Customer {
    id: string;
    name: string;
}

export interface Product {
    id: string;
    name: string;
    price: number;
}
