import { Customer, Product, Order } from './types';

export const mockCustomers: Customer[] = [
    { id: 'C01', name: 'Nguyễn Văn A' },
    { id: 'C02', name: 'Trần Thị B' },
    { id: 'C03', name: 'Lê Văn C' },
    { id: 'C04', name: 'Phạm Thị D' },
    { id: 'C05', name: 'Hoàng Văn E' },
];

export const mockProducts: Product[] = [
    { id: 'P01', name: 'Laptop Dell XPS 15', price: 35000000 },
    { id: 'P02', name: 'iPhone 15 Pro Max', price: 30000000 },
    { id: 'P03', name: 'Tai nghe Sony WH-1000XM5', price: 8000000 },
    { id: 'P04', name: 'Màn hình LG 27 Inch 4K', price: 12000000 },
    { id: 'P05', name: 'Bàn phím cơ Keychron Q1', price: 4000000 },
];

export const initialOrders: Order[] = [
    { id: 'DH001', customer: 'Nguyễn Văn A', date: '2026-04-15 10:00', products: ['P01'], total: 35000000, status: 'pending' },
    { id: 'DH002', customer: 'Trần Thị B', date: '2026-04-14 14:30', products: ['P02', 'P03'], total: 38000000, status: 'delivering' },
];
