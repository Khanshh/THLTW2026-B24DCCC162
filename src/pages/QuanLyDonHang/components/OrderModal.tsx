import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, InputNumber } from 'antd';
import { Customer, Product, Order } from '../types';

const { Option } = Select;

interface OrderModalProps {
    visible: boolean;
    onCancel: () => void;
    onSave: (values: any) => void;
    editingOrder: Order | null;
    orders: Order[];
    mockCustomers: Customer[];
    mockProducts: Product[];
}

const OrderModal: React.FC<OrderModalProps> = ({
    visible,
    onCancel,
    onSave,
    editingOrder,
    orders,
    mockCustomers,
    mockProducts,
}) => {
    const [form] = Form.useForm();

    const selectedProducts = Form.useWatch('products', form);

    useEffect(() => {
        if (visible) {
            if (editingOrder) {
                form.setFieldsValue(editingOrder);
            } else {
                form.resetFields();
                form.setFieldsValue({ status: 'pending', total: 0 });
            }
        }
    }, [visible, editingOrder, form]);

    useEffect(() => {
        if (visible) {
            let total = 0;
            if (selectedProducts && Array.isArray(selectedProducts)) {
                total = selectedProducts.reduce((sum, pId) => {
                    const prod = mockProducts.find(p => p.id === pId);
                    return sum + (prod ? prod.price : 0);
                }, 0);
            }
            form.setFieldsValue({ total });
        }
    }, [selectedProducts, visible, form, mockProducts]);

    const handleOk = () => {
        form.validateFields().then(values => {
            onSave(values);
        }).catch(info => {
            console.error('Validate Failed:', info);
        });
    };

    return (
        <Modal
            title={editingOrder ? "Sửa Đơn Hàng" : "Thêm Đơn Hàng"}
            visible={visible}
            onOk={handleOk}
            onCancel={onCancel}
            destroyOnClose
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="id"
                    label="Mã đơn hàng"
                    rules={[
                        { required: true, message: 'Vui lòng nhập mã đơn hàng' },
                        {
                            validator: async (_, value) => {
                                if (!value) return Promise.resolve();
                                if (!editingOrder || editingOrder.id !== value) {
                                    const isExist = orders.some(o => o.id === value);
                                    if (isExist) {
                                        return Promise.reject(new Error('Mã đơn hàng đã tồn tại'));
                                    }
                                }
                                return Promise.resolve();
                            }
                        }
                    ]}
                >
                    <Input disabled={!!editingOrder} placeholder="VD: DH003" />
                </Form.Item>

                <Form.Item
                    name="customer"
                    label="Khách hàng"
                    rules={[{ required: true, message: 'Vui lòng chọn khách hàng' }]}
                >
                    <Select showSearch placeholder="Chọn khách hàng" optionFilterProp="children">
                        {mockCustomers.map(c => (
                            <Option key={c.id} value={c.name}>{c.name}</Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    name="products"
                    label="Sản phẩm"
                    rules={[{ required: true, message: 'Vui lòng chọn ít nhất một sản phẩm' }]}
                >
                    <Select mode="multiple" placeholder="Chọn sản phẩm" optionFilterProp="children">
                        {mockProducts.map(p => (
                            <Option key={p.id} value={p.id}>
                                {p.name} - {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.price)}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    name="status"
                    label="Trạng thái"
                    rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
                >
                    <Select placeholder="Chọn trạng thái">
                        <Option value="pending">Chờ xác nhận</Option>
                        <Option value="delivering">Đang giao</Option>
                        <Option value="completed">Hoàn thành</Option>
                        <Option value="cancelled">Hủy</Option>
                    </Select>
                </Form.Item>

                <Form.Item name="total" label="Tổng tiền">
                    <InputNumber style={{ width: '100%' }} disabled formatter={(value) => `₫ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default OrderModal;
