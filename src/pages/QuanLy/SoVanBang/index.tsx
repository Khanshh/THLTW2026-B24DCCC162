import React, { useState } from 'react';
import { Table, Button, Popconfirm, Modal, Form, InputNumber } from 'antd';
import { useModel } from 'umi';

const SoVanBangPage: React.FC = () => {
    const { data, addSoVanBang, deleteSoVanBang } = useModel('soVanBang');
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    const handleCreate = (values: any) => {
        const success = addSoVanBang({ nam: values.nam });
        if (success) {
            setVisible(false);
            form.resetFields();
        }
    };

    const columns = [
        {
            title: 'Năm',
            dataIndex: 'nam',
            key: 'nam',
        },
        {
            title: 'Số vào sổ hiện tại',
            dataIndex: 'soVaoSoHienTai',
            key: 'soVaoSoHienTai',
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_: any, record: any) => (
                <Popconfirm
                    title="Bạn có chắc chắn muốn xóa?"
                    onConfirm={() => deleteSoVanBang(record.id)}
                >
                    <Button danger type="text">Xóa</Button>
                </Popconfirm>
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 16 }}>
                <Button type="primary" onClick={() => setVisible(true)}>
                    Thêm Sổ Văn Bằng Mới
                </Button>
            </div>

            <Table dataSource={data} columns={columns} rowKey="id" />

            <Modal
                title="Thêm Sổ Văn Bằng"
                visible={visible}
                onCancel={() => setVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} onFinish={handleCreate} layout="vertical">
                    <Form.Item
                        name="nam"
                        label="Năm"
                        rules={[{ required: true, message: 'Vui lòng nhập năm!' }]}
                    >
                        <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default SoVanBangPage;
