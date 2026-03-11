import { useState, useEffect } from 'react';

const LOCAL_PRODUCT_KEY = 'bt2_products';
const LOCAL_ORDER_KEY = 'bt2_orders';

const initialProducts = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
  { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
  { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
  { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
  { id: 7, name: 'Samsung Galaxy Tab S9', category: 'Máy tính bảng', price: 15000000, quantity: 7 },
  { id: 8, name: 'Logitech MX Master 3', category: 'Phụ kiện', price: 2500000, quantity: 25 },
];

const initialOrders = [
  {
    id: 'DH001',
    customerName: 'Nguyễn Văn A',
    phone: '0912345678',
    address: '123 Nguyễn Huệ, Q1, TP.HCM',
    products: [
      { productId: 1, productName: 'Laptop Dell XPS 13', quantity: 1, price: 25000000 },
    ],
    totalAmount: 25000000,
    status: 'Chờ xử lý',
    createdAt: '2024-01-15',
  },
];

export default function useShopModel() {
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  // load
  useEffect(() => {
    const p = localStorage.getItem(LOCAL_PRODUCT_KEY);
    const o = localStorage.getItem(LOCAL_ORDER_KEY);
    setProducts(p ? JSON.parse(p) : initialProducts);
    setOrders(o ? JSON.parse(o) : initialOrders);
  }, []);

  // save
  useEffect(() => {
    localStorage.setItem(LOCAL_PRODUCT_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(LOCAL_ORDER_KEY, JSON.stringify(orders));
  }, [orders]);

  const updateProduct = (id: number, data: any) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const addOrder = (order: any) => {
    setOrders(prev => [...prev, order]);
    // trừ kho
    setProducts(prev => {
      const clone = [...prev];
      order.products.forEach((item: any) => {
        const p = clone.find(x => x.id === item.productId);
        if (p) p.quantity -= item.quantity;
      });
      return clone;
    });
  };

  const updateOrderStatus = (id: string, status: string) => {
    const order = orders.find(o => o.id === id);
    if (!order) return;

    // handle kho
    if (order.status !== 'Hoàn thành' && status === 'Hoàn thành') {
      setProducts(prev => {
        const clone = [...prev];
        order.products.forEach((item: any) => {
          const p = clone.find(x => x.id === item.productId);
          if (p) p.quantity -= item.quantity;
        });
        return clone;
      });
    }

    if (order.status !== 'Đã hủy' && status === 'Đã hủy') {
      setProducts(prev => {
        const clone = [...prev];
        order.products.forEach((item: any) => {
          const p = clone.find(x => x.id === item.productId);
          if (p) p.quantity += item.quantity;
        });
        return clone;
      });
    }

    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  return {
    products,
    orders,
    updateProduct,
    addOrder,
    updateOrderStatus,
  };
}
