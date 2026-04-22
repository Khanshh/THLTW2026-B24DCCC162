import React, { useState } from 'react';
import { Card, Table, Button, Input, Select, Space, Tag, Modal, Form, Popconfirm, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { mockPosts, BlogPost } from './mock';

const { Option } = Select;
const { Title } = Typography;

const ManagePosts: React.FC = () => {
    const [data, setData] = useState<BlogPost[]>(mockPosts);
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState<string>('all');

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

    const [form] = Form.useForm();

    // Handle Search & Filter
    const filteredData = data.filter((item) => {
        const matchSearch = item.title.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'all' ? true : item.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const handleDelete = (id: string) => {
        const newData = data.filter((item) => item.id !== id);
        setData(newData);
        // Lưu ý: Cập nhật mockPosts nếu muốn giữ trạng thái, nhưng đây chỉ là mảng tĩnh
        const index = mockPosts.findIndex(p => p.id === id);
        if (index > -1) mockPosts.splice(index, 1);
    };

    const handleOpenModal = (post: BlogPost | null = null) => {
        setEditingPost(post);
        if (post) {
            form.setFieldsValue({
                ...post,
                tags: post.tags.join(', ') // Giả sử nhập tags qua chuỗi cách nhau dấu phẩy
            });
        } else {
            form.resetFields();
        }
        setIsModalVisible(true);
    };

    const handleSave = () => {
        form.validateFields().then((values) => {
            const processedTags = typeof values.tags === 'string'
                ? values.tags.split(',').map((t: string) => t.trim()).filter((t: string) => t)
                : values.tags;

            if (editingPost) {
                // Cập nhật
                const newData = data.map((item) => {
                    if (item.id === editingPost.id) {
                        const updated = { ...item, ...values, tags: processedTags };
                        // Update back to mock array
                        const mIndex = mockPosts.findIndex(p => p.id === item.id);
                        if (mIndex > -1) mockPosts[mIndex] = updated;
                        return updated;
                    }
                    return item;
                });
                setData(newData);
            } else {
                // Thêm mới
                const newPost: BlogPost = {
                    id: `post-${Date.now()}`,
                    avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
                    author: 'Admin', // Mặc định
                    date: new Date().toISOString().split('T')[0],
                    views: 0,
                    ...values,
                    tags: processedTags,
                };
                setData([newPost, ...data]);
                mockPosts.unshift(newPost);
            }
            setIsModalVisible(false);
        });
    };

    const columns = [
        {
            title: 'Tiêu đề',
            dataIndex: 'title',
            key: 'title',
            width: '30%',
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                let color = status === 'published' ? 'green' : 'volcano';
                let text = status === 'published' ? 'Đã đăng' : 'Bản nháp';
                return <Tag color={color}>{text}</Tag>;
            },
        },
        {
            title: 'Thẻ (Tags)',
            dataIndex: 'tags',
            key: 'tags',
            render: (tags: string[]) => (
                <>
                    {tags.map(tag => (
                        <Tag color="blue" key={tag}>{tag}</Tag>
                    ))}
                </>
            ),
        },
        {
            title: 'Lượt xem',
            dataIndex: 'views',
            key: 'views',
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_: any, record: BlogPost) => (
                <Space size="middle">
                    <Button type="text" icon={<EditOutlined />} style={{ color: '#1890ff' }} onClick={() => handleOpenModal(record)} />
                    <Popconfirm title="Bạn có chắc là muốn xóa bài viết này?" onConfirm={() => handleDelete(record.id)}>
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <Card bordered={false} style={{ borderRadius: 8 }}>
                <Title level={3}>Quản lý bài viết</Title>
                <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                    <Space>
                        <Input
                            placeholder="Tìm theo tiêu đề"
                            prefix={<SearchOutlined />}
                            allowClear
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                        <Select defaultValue="all" style={{ width: 150 }} onChange={setFilterStatus}>
                            <Option value="all">Tất cả trạng thái</Option>
                            <Option value="published">Đã đăng</Option>
                            <Option value="draft">Bản nháp</Option>
                        </Select>
                    </Space>
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
                        Thêm bài viết
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={filteredData}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />

                {/* Modal Thêm / Sửa */}
                <Modal
                    title={editingPost ? 'Sửa bài viết' : 'Thêm bài viết mới'}
                    visible={isModalVisible}
                    onOk={handleSave}
                    onCancel={() => setIsModalVisible(false)}
                    width={800}
                    okText="Lưu"
                    cancelText="Hủy"
                >
                    <Form form={form} layout="vertical">
                        <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}>
                            <Input placeholder="Nhập tiêu đề" />
                        </Form.Item>
                        <Form.Item name="slug" label="Slug" rules={[{ required: true, message: 'Vui lòng nhập slug!' }]}>
                            <Input placeholder="vi-du-slug-bai-viet" />
                        </Form.Item>
                        <Form.Item name="cover" label="Ảnh đại diện (URL)">
                            <Input placeholder="https://example.com/image.jpg" />
                        </Form.Item>
                        <Form.Item name="tags" label="Thẻ (Tags)" extra="Nhập các thẻ cách nhau bằng dấu phẩy (Ví dụ: React, Frontend)">
                            <Input placeholder="React, Node" />
                        </Form.Item>
                        <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}>
                            <Select>
                                <Option value="draft">Bản nháp</Option>
                                <Option value="published">Đã đăng</Option>
                            </Select>
                        </Form.Item>
                        <Form.Item name="summary" label="Tóm tắt nội dung" rules={[{ required: true, message: 'Vui lòng tóm tắt!' }]}>
                            <Input.TextArea rows={2} />
                        </Form.Item>
                        <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}>
                            <Input.TextArea rows={8} />
                        </Form.Item>
                    </Form>
                </Modal>
            </Card>
        </div>
    );
};

export default ManagePosts;
