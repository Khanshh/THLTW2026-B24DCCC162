import React, { useState } from 'react';
import { message } from 'antd';
import ProductTable from './ProductTable';
import ProductForm from './ProductForm';

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const initialData: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
  { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
  { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
  { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

const BT1: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialData);
  const [open, setOpen] = useState(false);

  const handleAdd = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      id: Date.now(),
      ...product,
    };
    setProducts([newProduct, ...products]);
    message.success('Thêm sản phẩm thành công!');
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
    message.success('Xóa sản phẩm thành công!');
  };

  return (
    <>
      <ProductTable
        data={products}
        onAdd={() => setOpen(true)}
        onDelete={handleDelete}
      />

      <ProductForm
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  );
};

export default BT1;
