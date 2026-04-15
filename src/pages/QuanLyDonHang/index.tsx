import React, { useState, useMemo } from 'react';
import { Card, Table, Input, Select, Tag, Row, Col, Typography, Button, Space, message, Popconfirm } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, StopOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { Order } from './types';
import { mockCustomers, mockProducts, initialOrders } from './mock';
import OrderModal from './components/OrderModal';

const { Title } = Typography;
const { Option } = Select;

const QuanLyDonHang: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>(initialOrders);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingOrder, setEditingOrder] = useState<Order | null>(null);

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const matchSearch =
                order.id.toLowerCase().includes(searchText.toLowerCase()) ||
                order.customer.toLowerCase().includes(searchText.toLowerCase());
            const matchStatus = statusFilter ? order.status === statusFilter : true;
            return matchSearch && matchStatus;
        });
    }, [orders, searchText, statusFilter]);

    const handleAdd = () => {
        setEditingOrder(null);
        setIsModalVisible(true);
    };

    const handleEdit = (record: Order) => {
        setEditingOrder(record);
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
    };

    const handleSave = (values: any) => {
        if (editingOrder) {
            const newOrders = orders.map(o => o.id === editingOrder.id ? { ...o, ...values } : o);
            setOrders(newOrders);
            message.success('Cập nhật đơn hàng thành công');
        } else {
            const newOrder: Order = {
                ...values,
                date: dayjs().format('YYYY-MM-DD HH:mm'),
            };
            setOrders([newOrder, ...orders]);
            message.success('Thêm đơn hàng thành công');
        }
        setIsModalVisible(false);
    };

    const handleCancelOrder = (id: string) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status: 'cancelled' } : o));
        message.success('Đã hủy đơn hàng thành công');
    };

    const columns: ColumnsType<Order> = [
        {
            title: 'Mã đơn hàng',
            dataIndex: 'id',
            key: 'id',
            width: 150,
        },
        {
            title: 'Khách hàng',
            dataIndex: 'customer',
            key: 'customer',
        },
        {
            title: 'Ngày đặt hàng',
            dataIndex: 'date',
            key: 'date',
            sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        },
        {
            title: 'Tổng tiền',
            dataIndex: 'total',
            key: 'total',
            render: (value: number) =>
                new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value),
            sorter: (a, b) => a.total - b.total,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                let color = 'default';
                let label = status;
                switch (status) {
                    case 'pending': color = 'gold'; label = 'Chờ xác nhận'; break;
                    case 'delivering': color = 'blue'; label = 'Đang giao'; break;
                    case 'completed': color = 'green'; label = 'Hoàn thành'; break;
                    case 'cancelled': color = 'red'; label = 'Hủy'; break;
                }
                return <Tag color={color}>{label}</Tag>;
            },
            width: 150,
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 200,
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                        style={{ padding: 0 }}
                    >
                        Sửa
                    </Button>
                    <Popconfirm
                        title="Bạn có chắc chắn muốn hủy đơn hàng này không?"
                        onConfirm={() => handleCancelOrder(record.id)}
                        okText="Đồng ý"
                        cancelText="Hủy bỏ"
                        disabled={record.status !== 'pending'}
                    >
                        <Button
                            type="link"
                            danger
                            icon={<StopOutlined />}
                            style={{ padding: 0 }}
                            disabled={record.status !== 'pending'}
                        >
                            Hủy
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        }
    ];

    return (
        <div style={{ padding: 24 }}>
            <Card bordered={false}>
                <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
                    <Col>
                        <Title level={4} style={{ margin: 0 }}>Quản Lý Đơn Hàng</Title>
                    </Col>
                    <Col>
                        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                            Thêm Đơn Hàng
                        </Button>
                    </Col>
                </Row>

                <Row gutter={16} style={{ marginBottom: 16 }}>
                    <Col xs={24} sm={12} md={8}>
                        <Input
                            placeholder="Tìm kiếm theo Mã đơn hàng hoặc Khách hàng"
                            prefix={<SearchOutlined />}
                            allowClear
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Select
                            placeholder="Lọc theo trạng thái"
                            style={{ width: '100%' }}
                            allowClear
                            onChange={(value) => setStatusFilter(value)}
                        >
                            <Option value="pending">Chờ xác nhận</Option>
                            <Option value="delivering">Đang giao</Option>
                            <Option value="completed">Hoàn thành</Option>
                            <Option value="cancelled">Hủy</Option>
                        </Select>
                    </Col>
                </Row>

                <Table
                    columns={columns}
                    dataSource={filteredOrders}
                    rowKey="id"
                    pagination={{
                        showSizeChanger: true,
                        defaultPageSize: 10,
                    }}
                />
            </Card>

            <OrderModal
                visible={isModalVisible}
                onCancel={handleCancel}
                onSave={handleSave}
                editingOrder={editingOrder}
                orders={orders}
                mockCustomers={mockCustomers}
                mockProducts={mockProducts}
            />
        </div>
    );
};

export default QuanLyDonHang;
