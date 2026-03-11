import { Table, Tag, Button, Modal, Form, InputNumber, Input, Select } from 'antd';
import { useState } from 'react';
import { useModel } from '@umijs/max';

export default function Products() {
  const { products, updateProduct } = useModel('shop');
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [form] = Form.useForm();

  const columns = [
    { title: 'STT', render: (_: any, __: any, i: number) => i + 1 },
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Danh mục', dataIndex: 'category' },
    { title: 'Giá', dataIndex: 'price', render: (v: number) => v.toLocaleString() + '₫' },
    { title: 'Tồn kho', dataIndex: 'quantity' },
    {
      title: 'Trạng thái',
      render: (r: any) => {
        if (r.quantity === 0) return <Tag color="red">Hết hàng</Tag>;
        if (r.quantity <= 10) return <Tag color="orange">Sắp hết</Tag>;
        return <Tag color="green">Còn hàng</Tag>;
      }
    },
    {
      title: 'Thao tác',
      render: (r: any) => <Button onClick={() => openEdit(r)}>Sửa</Button>
    },
  ];

  const openEdit = (record: any) => {
    setEditItem(record);
    form.setFieldsValue(record);
    setOpen(true);
  };

  const onFinish = (values: any) => {
    updateProduct(editItem.id, values);
    setOpen(false);
  };

  return (
    <>
      <Table rowKey="id" dataSource={products} columns={columns} pagination={{ pageSize: 5 }} />

      <Modal open={open} onCancel={() => setOpen(false)} onOk={() => form.submit()} title="Sửa sản phẩm">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Tên"><Input /></Form.Item>
          <Form.Item name="category" label="Danh mục"><Input /></Form.Item>
          <Form.Item name="price" label="Giá"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="quantity" label="Tồn kho"><InputNumber style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </>
  );
}
