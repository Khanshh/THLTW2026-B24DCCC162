import React, { useState } from 'react';
import { Table, Button, Popconfirm, Modal, Form, Input, Select } from 'antd';
import { useModel } from 'umi';

const BieuMauPage: React.FC = () => {
    const { data, addTruong, deleteTruong } = useModel('truongThongTin');
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    const handleCreate = (values: any) => {
        const success = addTruong({
            tenTruong: values.tenTruong,
            kieuDuLieu: values.kieuDuLieu,
        });
        if (success) {
            setVisible(false);
            form.resetFields();
        }
    };

    const columns = [
        { title: 'Tên Trường Thông Tin', dataIndex: 'tenTruong', key: 'tenTruong' },
        {
            title: 'Kiểu Dữ Liệu', dataIndex: 'kieuDuLieu', key: 'kieuDuLieu', render: (val: string) => {
                switch (val) {
                    case 'String': return 'Chuỗi Text';
                    case 'Number': return 'Số';
                    case 'Date': return 'Ngày Tháng';
                    default: return val;
                }
            }
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_: any, record: any) => (
                <Popconfirm title="Bạn có chắc chắn muốn xóa trường này?" onConfirm={() => deleteTruong(record.id)}>
                    <Button danger type="text">Xóa</Button>
                </Popconfirm>
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 16 }}>
                <Button type="primary" onClick={() => setVisible(true)}>Thêm Trường Mới</Button>
            </div>
            <Table dataSource={data} columns={columns} rowKey="id" />

            <Modal
                title="Cấu Hình Trường Nhập Liệu Mới"
                visible={visible}
                onCancel={() => setVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} onFinish={handleCreate} layout="vertical">
                    <Form.Item name="tenTruong" label="Tên Trường Thông Tin" rules={[{ required: true }]}>
                        <Input placeholder="Ví dụ: Dân tộc, Nơi sinh..." />
                    </Form.Item>
                    <Form.Item name="kieuDuLieu" label="Kiểu Dữ Liệu" rules={[{ required: true }]}>
                        <Select>
                            <Select.Option value="String">String (Chuỗi)</Select.Option>
                            <Select.Option value="Number">Number (Số)</Select.Option>
                            <Select.Option value="Date">Date (Ngày Tháng)</Select.Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};
export default BieuMauPage;
