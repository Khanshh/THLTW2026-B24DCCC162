import React from 'react';
import { Drawer, Form, Input, Button } from 'antd';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; price: number; quantity: number }) => void;
}

const ProductForm: React.FC<Props> = ({ open, onClose, onSubmit }) => {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    onSubmit(values);
    form.resetFields();
    onClose();
  };

  return (
    <Drawer visible={open} onClose={onClose} title="Thêm sản phẩm" width={400}>
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item name="name" label="Tên sản phẩm" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="price"
          label="Giá"
          rules={[
            { required: true },
            { validator(_, value) {
                if (value > 0) return Promise.resolve();
                return Promise.reject('Giá phải > 0');
            }}
          ]}
        >
          <Input type="number" />
        </Form.Item>

        <Form.Item
          name="quantity"
          label="Số lượng"
          rules={[
            { required: true },
            {
              validator(_, value) {
                if (Number.isInteger(+value) && value > 0) return Promise.resolve();
                return Promise.reject('Số lượng phải là số nguyên dương');
              }
            }
          ]}
        >
          <Input type="number" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Thêm
        </Button>
      </Form>
    </Drawer>
  );
};

export default ProductForm;
