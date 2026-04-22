import React, { useState } from 'react';
import { Card, Table, Button, Input, Space, Modal, Form, Popconfirm, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { mockTagsData, mockPosts } from './mock';

const { Title } = Typography;

interface TagItem {
    id: string;
    name: string;
    count: number;
}

const ManageTags: React.FC = () => {
    const [data, setData] = useState<TagItem[]>(mockTagsData);
    const [searchText, setSearchText] = useState('');

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingTag, setEditingTag] = useState<TagItem | null>(null);

    const [form] = Form.useForm();

    // Search
    const filteredData = data.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const handleDelete = (id: string) => {
        const newData = data.filter((item) => item.id !== id);
        setData(newData);
        const index = mockTagsData.findIndex(t => t.id === id);
        if (index > -1) mockTagsData.splice(index, 1);
    };

    const handleOpenModal = (tag: TagItem | null = null) => {
        setEditingTag(tag);
        if (tag) {
            form.setFieldsValue(tag);
        } else {
            form.resetFields();
        }
        setIsModalVisible(true);
    };

    const handleSave = () => {
        form.validateFields().then((values) => {
            if (editingTag) {
                // Edit
                const oldName = editingTag.name;
                const newName = values.name;

                const newData = data.map((item) => {
                    if (item.id === editingTag.id) {
                        const updated = { ...item, ...values };
                        const mIndex = mockTagsData.findIndex(t => t.id === item.id);
                        if (mIndex > -1) mockTagsData[mIndex] = updated;
                        return updated;
                    }
                    return item;
                });

                // Update tags in posts as well if renaming
                if (oldName !== newName) {
                    mockPosts.forEach(post => {
                        const tagIndex = post.tags.indexOf(oldName);
                        if (tagIndex > -1) {
                            post.tags[tagIndex] = newName;
                        }
                    });
                }
                setData(newData);
            } else {
                // Add
                const newTag: TagItem = {
                    id: `tag-${Date.now()}`,
                    count: 0,
                    ...values,
                };
                setData([newTag, ...data]);
                mockTagsData.unshift(newTag);
            }
            setIsModalVisible(false);
        });
    };

    const columns = [
        {
            title: 'Tên thẻ',
            dataIndex: 'name',
            key: 'name',
            width: '50%',
        },
        {
            title: 'Số bài viết đang sử dụng',
            dataIndex: 'count',
            key: 'count',
            render: (count: number, record: TagItem) => {
                // Compute dynamically if we want real mapping:
                const realCount = mockPosts.filter(p => p.tags.includes(record.name)).length;
                return realCount || count;
            }
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_: any, record: TagItem) => (
                <Space size="middle">
                    <Button type="text" icon={<EditOutlined />} style={{ color: '#1890ff' }} onClick={() => handleOpenModal(record)} />
                    <Popconfirm title="Bạn có chắc xóa thẻ này? (Chú ý: Chưa tự xóa khỏi các bài viết)" onConfirm={() => handleDelete(record.id)}>
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <Card bordered={false} style={{ borderRadius: 8 }}>
                <Title level={3}>Quản lý thẻ (Tags)</Title>
                <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                    <Input
                        placeholder="Tìm theo tên thẻ"
                        prefix={<SearchOutlined />}
                        allowClear
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{ width: 250 }}
                    />
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
                        Thêm thẻ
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
                    title={editingTag ? 'Sửa thông tin thẻ' : 'Thêm thẻ mới'}
                    visible={isModalVisible}
                    onOk={handleSave}
                    onCancel={() => setIsModalVisible(false)}
                    okText="Lưu"
                    cancelText="Hủy"
                >
                    <Form form={form} layout="vertical">
                        <Form.Item
                            name="name"
                            label="Tên thẻ"
                            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ!' }]}
                        >
                            <Input placeholder="Nhập tên thẻ" />
                        </Form.Item>
                    </Form>
                </Modal>
            </Card>
        </div>
    );
};

export default ManageTags;
