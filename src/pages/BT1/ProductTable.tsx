import React, { useState } from 'react';
import { Table, Button, Popconfirm, Input } from 'antd';

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Props {
  data: Product[];
  onAdd: () => void;
  onDelete: (id: number) => void;
}

const ProductTable: React.FC<Props> = ({ data, onAdd, onDelete }) => {
  const [search, setSearch] = useState('');

  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      title: 'STT',
      render: (_: any, __: Product, index: number) => index + 1,
    },
    { title: 'Tên sản phẩm', dataIndex: 'name' },
    { title: 'Giá', dataIndex: 'price' },
    { title: 'Số lượng', dataIndex: 'quantity' },
    {
      title: 'Thao tác',
      render: (_: any, record: Product) => (
        <Popconfirm title="Xác nhận xóa?" onConfirm={() => onDelete(record.id)}>
          <Button danger>Xóa</Button>
        </Popconfirm>
      )
    }
  ];

  return (
    <>
      <div style={{ display: 'flex', marginBottom: 12, gap: 8 }}>
        <Input.Search
          placeholder="Tìm theo tên..."
          allowClear
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button type="primary" onClick={onAdd}>Thêm sản phẩm</Button>
      </div>

      <Table columns={columns} dataSource={filtered} rowKey="id" />
    </>
  );
};

export default ProductTable;
