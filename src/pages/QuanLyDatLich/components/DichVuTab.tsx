import React, { useState } from 'react';
import {
    Table,
    Button,
    Modal,
    Form,
    Input,
    Space,
    InputNumber,
    message,
    Popconfirm,
} from 'antd';
import {
    PlusOutlined,
    DeleteOutlined,
    EditOutlined,
} from '@ant-design/icons';
import { DichVu } from '../types';

const DichVuTab = ({
    data,
    setData,
}: {
    data: DichVu[];
    setData: React.Dispatch<React.SetStateAction<DichVu[]>>;
}) => {
    const [visible, setVisible] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    const handleOpenAdd = () => {
        setEditingId(null);
        form.resetFields();
        setVisible(true);
    };

    const handleOpenEdit = (record: DichVu) => {
        setEditingId(record.id);
        form.setFieldsValue({
            tenDichVu: record.tenDichVu,
            gia: record.gia,
            thoiGianThucHien: record.thoiGianThucHien,
        });
        setVisible(true);
    };

    const handleOk = () => {
        form.validateFields().then((values) => {
            const newData: DichVu = {
                id: editingId ? editingId : Date.now().toString(),
                ...values,
            };

            if (editingId) {
                setData(data.map((item) => (item.id === editingId ? newData : item)));
                message.success('Cập nhật dịch vụ thành công');
            } else {
                setData([...data, newData]);
                message.success('Thêm dịch vụ thành công');
            }

            setVisible(false);
            form.resetFields();
        });
    };

    const cols = [
        { title: 'Tên Dịch Vụ', dataIndex: 'tenDichVu' },
        {
            title: 'Giá (VNĐ)',
            dataIndex: 'gia',
            render: (val: number) => val.toLocaleString() + ' đ',
        },
        {
            title: 'Thời gian thực hiện (Phút)',
            dataIndex: 'thoiGianThucHien',
            render: (val: number) => val + ' phút',
        },
        {
            title: 'Hành động',
            render: (_: any, record: DichVu) => (
                <Space>
                    <Button
                        type="primary"
                        ghost
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => handleOpenEdit(record)}
                    />
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xoá?"
                        onConfirm={() => {
                            setData(data.filter((d) => d.id !== record.id));
                            message.success('Xoá thành công');
                        }}
                    >
                        <Button danger icon={<DeleteOutlined />} size="small" />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleOpenAdd}
                style={{ marginBottom: 16 }}
            >
                Thêm Dịch Vụ Mới
            </Button>
            <Table dataSource={data} columns={cols} rowKey="id" pagination={{ pageSize: 5 }} />

            <Modal
                title={editingId ? 'Sửa Dịch Vụ' : 'Thêm Dịch Vụ'}
                visible={visible}
                onOk={handleOk}
                onCancel={() => setVisible(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="tenDichVu"
                        label="Tên Dịch Vụ"
                        rules={[{ required: true, message: 'Vui lòng nhập!' }]}
                    >
                        <Input placeholder="Ví dụ: Cắt tóc nam" />
                    </Form.Item>
                    <Form.Item
                        name="gia"
                        label="Phí dịch vụ (VNĐ)"
                        rules={[{ required: true, message: 'Vui lòng nhập phí!' }]}
                    >
                        <InputNumber
                            min={0}
                            step={1000}
                            style={{ width: '100%' }}
                            placeholder="Ví dụ: 50000"
                            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={(value) => value!.replace(/\$\s?|(,*)/g, '')}
                        />
                    </Form.Item>
                    <Form.Item
                        name="thoiGianThucHien"
                        label="Thời gian thực hiện (Phút)"
                        rules={[{ required: true, message: 'Vui lòng nhập!' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} placeholder="Ví dụ: 30" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default DichVuTab;
