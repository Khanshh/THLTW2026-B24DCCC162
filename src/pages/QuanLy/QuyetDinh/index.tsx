import React, { useState } from 'react';
import { Table, Button, Popconfirm, Modal, Form, Input, Select, DatePicker } from 'antd';
import { useModel } from 'umi';

const QuyetDinhPage: React.FC = () => {
    const { data, addQuyetDinh, deleteQuyetDinh } = useModel('quyetDinh');
    const { data: soVanBangData } = useModel('soVanBang');

    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    const handleCreate = (values: any) => {
        addQuyetDinh({
            soQuyetDinh: values.soQuyetDinh,
            ngayBanHanh: values.ngayBanHanh.format('YYYY-MM-DD'),
            trichYeu: values.trichYeu,
            soVanBangId: values.soVanBangId,
        });
        setVisible(false);
        form.resetFields();
    };

    const columns = [
        { title: 'Số QĐ', dataIndex: 'soQuyetDinh', key: 'soQuyetDinh' },
        { title: 'Ngày Ban Hành', dataIndex: 'ngayBanHanh', key: 'ngayBanHanh' },
        { title: 'Trích Yếu', dataIndex: 'trichYeu', key: 'trichYeu' },
        {
            title: 'Sổ Văn Bằng (Năm)',
            dataIndex: 'soVanBangId',
            key: 'soVanBangId',
            render: (id: string) => {
                const sb = soVanBangData.find((item: any) => item.id === id);
                return sb ? sb.nam : 'Không rõ';
            },
        },
        { title: 'Lượt Tra Cứu', dataIndex: 'luotTraCuu', key: 'luotTraCuu', render: (val: number) => val || 0 },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_: any, record: any) => (
                <Popconfirm title="Bạn có chắc chắn muốn xóa?" onConfirm={() => deleteQuyetDinh(record.id)}>
                    <Button danger type="text">Xóa</Button>
                </Popconfirm>
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 16 }}>
                <Button type="primary" onClick={() => setVisible(true)}>Thêm Quyết Định Mới</Button>
            </div>

            <Table dataSource={data} columns={columns} rowKey="id" />

            <Modal title="Thêm Quyết Định Tốt Nghiệp" visible={visible} onCancel={() => setVisible(false)} onOk={() => form.submit()}>
                <Form form={form} onFinish={handleCreate} layout="vertical">
                    <Form.Item name="soQuyetDinh" label="Số QĐ" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="ngayBanHanh" label="Ngày Ban Hành" rules={[{ required: true }]}>
                        <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
                    </Form.Item>
                    <Form.Item name="trichYeu" label="Trích Yếu" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="soVanBangId" label="Thuộc Sổ Văn Bằng (Năm)" rules={[{ required: true }]}>
                        <Select>
                            {soVanBangData.map((sb: any) => (
                                <Select.Option key={sb.id} value={sb.id}>
                                    Sổ năm {sb.nam} (số gọi hiện tại: {sb.soVaoSoHienTai})
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};
export default QuyetDinhPage;
