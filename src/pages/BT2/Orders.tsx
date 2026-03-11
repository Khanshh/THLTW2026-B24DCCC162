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
import { useState, useMemo } from 'react';
import { useModel } from '@umijs/max';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  DatePicker,
  Tag,
  Space,
  message,
} from 'antd';
import dayjs from 'dayjs';

export default function Orders() {
  const { products, orders, addOrder, updateOrderStatus } = useModel('shop');
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const [form] = Form.useForm();

  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);

  const statuses = ['Chờ xử lý', 'Đang giao', 'Hoàn thành', 'Đã hủy'];

  const calcTotal = useMemo(() => {
    let total = 0;
    selectedProducts.forEach((item: any) => {
      const p = products.find((x) => x.id === item.productId);
      if (p) total += item.quantity * p.price;
    });
    return total;
  }, [selectedProducts, products]);

  const handleSelectProducts = (productIds: number[]) => {
    const result = productIds.map((id) => {
      const exist = selectedProducts.find((x: any) => x.productId === id);
      if (exist) return exist;
      return { productId: id, quantity: 1 };
    });
    setSelectedProducts(result);
  };

  const submitOrder = (values: any) => {
    // validate kho
    for (const item of selectedProducts) {
      const p = products.find((x) => x.id === item.productId);
      if (p && item.quantity > p.quantity) {
        message.error(`Sản phẩm ${p.name} vượt quá tồn kho!`);
        return;
      }
    }

    const newOrder = {
      id: 'DH' + String(orders.length + 1).padStart(3, '0'),
      customerName: values.customerName,
      phone: values.phone,
      address: values.address,
      products: selectedProducts.map((item) => {
        const p = products.find((x) => x.id === item.productId)!;
        return {
          productId: p.id,
          productName: p.name,
          quantity: item.quantity,
          price: p.price,
        };
      }),
      totalAmount: calcTotal,
      status: 'Chờ xử lý',
      createdAt: dayjs().format('YYYY-MM-DD'),
    };

    addOrder(newOrder);
    setOpen(false);
    form.resetFields();
    setSelectedProducts([]);
  };

  const columns = [
    { title: 'Mã', dataIndex: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName' },
    {
      title: 'Số SP',
      render: (r: any) => r.products.length,
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'totalAmount',
      render: (v: number) => v.toLocaleString() + '₫',
    },
    {
      title: 'Trạng thái',
      render: (r: any) => {
        const color =
          r.status === 'Chờ xử lý'
            ? 'gold'
            : r.status === 'Đang giao'
            ? 'blue'
            : r.status === 'Hoàn thành'
            ? 'green'
            : 'red';
        return <Tag color={color}>{r.status}</Tag>;
      },
    },
    { title: 'Ngày tạo', dataIndex: 'createdAt' },
    {
      title: 'Thao tác',
      render: (r: any) => (
        <Space>
          <Select
            value={r.status}
            onChange={(val) => updateOrderStatus(r.id, val)}
            options={statuses.map((s) => ({ value: s, label: s }))}
            style={{ width: 130 }}
          />
          <Button onClick={() => setDetail(r)}>Chi tiết</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)} style={{ marginBottom: 10 }}>
        Tạo đơn hàng
      </Button>

      <Table rowKey="id" dataSource={orders} columns={columns} pagination={{ pageSize: 5 }} />

      <Modal open={open} onCancel={() => setOpen(false)} onOk={() => form.submit()} title="Tạo đơn hàng">
        <Form form={form} layout="vertical" onFinish={submitOrder}>
          <Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="phone"
            label="SĐT"
            rules={[
              { required: true },
              { pattern: /^[0-9]{10,11}$/, message: 'SĐT không hợp lệ' },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item label="Sản phẩm">
            <Select
              mode="multiple"
              placeholder="Chọn sản phẩm"
              onChange={handleSelectProducts}
              options={products.map((p) => ({ value: p.id, label: p.name }))}
            />
          </Form.Item>

          {selectedProducts.map((item: any) => {
            const prod = products.find((p) => p.id === item.productId)!;
            return (
              <Form.Item key={item.productId} label={`${prod.name} (tồn ${prod.quantity})`}>
                <InputNumber
                  min={1}
                  value={item.quantity}
                  onChange={(val) => {
                    setSelectedProducts((prev) =>
                      prev.map((x) =>
                        x.productId === item.productId ? { ...x, quantity: val || 1 } : x,
                      ),
                    );
                  }}
                />
              </Form.Item>
            );
          })}

          <div style={{ marginTop: 10 }}>
            <b>Tổng tiền: </b> {calcTotal.toLocaleString()}₫
          </div>
        </Form>
      </Modal>

      <Modal open={detail !== null} onCancel={() => setDetail(null)} footer={null} title="Chi tiết đơn">
        {detail && (
          <>
            <p><b>Khách:</b> {detail.customerName}</p>
            <p><b>SĐT:</b> {detail.phone}</p>
            <p><b>Địa chỉ:</b> {detail.address}</p>
            <p><b>Ngày:</b> {detail.createdAt}</p>
            <p><b>Tổng:</b> {detail.totalAmount.toLocaleString()}₫</p>

            <Table
              dataSource={detail.products}
              rowKey="productId"
              pagination={false}
              size="small"
              columns={[
                { title: 'SP', dataIndex: 'productName' },
                { title: 'SL', dataIndex: 'quantity' },
                {
                  title: 'Giá',
                  dataIndex: 'price',
                  render: (v: number) => v.toLocaleString() + '₫',
                },
                {
                  title: 'Tổng',
                  render: (r: any) => (r.price * r.quantity).toLocaleString() + '₫',
                },
              ]}
            />
          </>
        )}
      </Modal>
    </>
  );
}
