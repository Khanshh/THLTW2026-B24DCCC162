import { useState } from 'react';
import { Card, Table, Button, Space, Typography, Popconfirm, Modal, Form, Input, InputNumber, Upload, message, Rate, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { TextArea } = Input;

export interface AdminDestinationItem {
    id: string;
    title: string;
    location: string;
    description: string;
    visitTime: string;
    cost_food: number;
    cost_accommodation: number;
    cost_transport: number;
    rating: number;
    image: string;
}

// MOCK DATA
const initialData: AdminDestinationItem[] = [
    {
        id: '1',
        title: 'Vịnh Hạ Long',
        location: 'Quảng Ninh',
        description: 'Di sản thiên nhiên thế giới, nổi tiếng với hàng ngàn hòn đảo đá vôi.',
        visitTime: '2-3 ngày',
        cost_food: 1500000,
        cost_accommodation: 2000000,
        cost_transport: 1000000,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1528127269322-5398d2b9ba25?w=500&q=80',
    },
    {
        id: '2',
        title: 'Sapa',
        location: 'Lào Cai',
        description: 'Thị trấn trong sương, ruộng bậc thang tuyệt đẹp.',
        visitTime: '3-4 ngày',
        cost_food: 1200000,
        cost_accommodation: 1500000,
        cost_transport: 800000,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1506161245051-bd475d4f3bbf?w=500&q=80',
    }
];

const QuanLyDiemDen = () => {
    const [data, setData] = useState<AdminDestinationItem[]>(initialData);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    const handleAdd = () => {
        setEditingId(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleEdit = (record: AdminDestinationItem) => {
        setEditingId(record.id);
        form.setFieldsValue({
            ...record,
        });
        setIsModalVisible(true);
    };

    const handleDelete = (id: string) => {
        setData(data.filter((item: any) => item.id !== id));
        message.success('Xóa thành công!');
    };

    const handleModalOk = () => {
        form.validateFields().then(values => {
            if (editingId) {
                // Update
                setData(data.map((item: any) => item.id === editingId ? { ...item, ...values } : item));
                message.success('Cập nhật thành công!');
            } else {
                // Add
                setData([...data, { id: Math.random().toString(), ...values }]);
                message.success('Thêm mới thành công!');
            }
            setIsModalVisible(false);
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const columns: any = [
        {
            title: 'Hình ảnh',
            dataIndex: 'image',
            key: 'image',
            render: (text: string) => <img src={text || 'https://via.placeholder.com/150'} alt="img" style={{ width: '80px', borderRadius: '8px' }} />
        },
        {
            title: 'Tên & Địa điểm',
            key: 'title',
            render: (_: any, record: AdminDestinationItem) => (
                <>
                    <Text strong>{record.title}</Text><br />
                    <Text type="secondary">{record.location}</Text>
                </>
            )
        },
        {
            title: 'Mô tả & Thời gian',
            key: 'desc',
            width: '25%',
            render: (_: any, record: AdminDestinationItem) => (
                <>
                    <Text>{record.description}</Text><br />
                    <Text type="secondary" italic>Thời gian: {record.visitTime}</Text>
                </>
            )
        },
        {
            title: 'Định mức (VNĐ)',
            key: 'costs',
            render: (_: any, record: AdminDestinationItem) => (
                <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '13px' }}>
                    <li>Ăn uống: {record.cost_food.toLocaleString()}</li>
                    <li>Lưu trú: {record.cost_accommodation.toLocaleString()}</li>
                    <li>Đi lại: {record.cost_transport.toLocaleString()}</li>
                </ul>
            )
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_: any, record: AdminDestinationItem) => (
                <Space size="middle">
                    <Button type="primary" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
                    <Popconfirm title="Xác nhận xóa?" onConfirm={() => handleDelete(record.id)}>
                        <Button type="primary" danger size="small" icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '24px' }}>
            <Card
                title={<Title level={3} style={{ margin: 0 }}>Quản lý điểm đến</Title>}
                extra={
                    <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                        Thêm điểm đến
                    </Button>
                }
            >
                <Table
                    columns={columns}
                    dataSource={data}
                    rowKey="id"
                    scroll={{ x: 800 }}
                />
            </Card>

            <Modal
                title={editingId ? 'Sửa thông tin điểm đến' : 'Thêm điểm đến mới'}
                visible={isModalVisible}
                onOk={handleModalOk}
                onCancel={() => setIsModalVisible(false)}
                width={800}
                okText="Lưu lại"
                cancelText="Hủy"
            >
                <Form form={form} layout="vertical">
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="title" label="Tên điểm đến" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="location" label="Khu vực/Tỉnh thành" rules={[{ required: true }]}>
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item name="description" label="Mô tả">
                        <TextArea rows={3} />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item name="visitTime" label="Thời gian tham quan (VD: 2 ngày)">
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="rating" label="Rating (X/5)">
                                <Rate allowHalf />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="image" label="URL Ảnh/Upload" extra="Hỗ trợ URL hoặc upload giả lập">
                                <Input placeholder="https://" />
                                <Upload showUploadList={false} beforeUpload={() => false}>
                                    <Button icon={<UploadOutlined />} style={{ marginTop: '8px' }}>Tải ảnh lên</Button>
                                </Upload>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Title level={5}>Mức chi phí bình quân (VNĐ)</Title>
                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item name="cost_food" label="Ăn uống" initialValue={0}>
                                <InputNumber style={{ width: '100%' }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="cost_accommodation" label="Lưu trú" initialValue={0}>
                                <InputNumber style={{ width: '100%' }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="cost_transport" label="Di chuyển" initialValue={0}>
                                <InputNumber style={{ width: '100%' }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
        </div>
    );
};

export default QuanLyDiemDen;
