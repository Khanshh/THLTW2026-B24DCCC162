import React, { useState } from 'react';
import { Table, Button, Popconfirm, Modal, Form, Input, InputNumber, Select, DatePicker, message, Row, Col } from 'antd';
import { useModel } from 'umi';

const VanBangPage: React.FC = () => {
    const { data, addVanBang, deleteVanBang } = useModel('vanBang');
    const { data: quyetDinhData } = useModel('quyetDinh');
    const { incrementSoVaoSo, data: soVanBangData } = useModel('soVanBang');
    const { data: truongThongTinData } = useModel('truongThongTin');

    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    const handleCreate = (values: any) => {
        const qd = quyetDinhData.find((item: any) => item.id === values.quyetDinhId);
        if (!qd) {
            message.error('Quyết định không tồn tại!');
            return;
        }

        let dynamicData: any = {};
        truongThongTinData.forEach((truong: any) => {
            const val = values[truong.id];
            if (val !== undefined) {
                if (truong.kieuDuLieu === 'Date' && val && val.format) {
                    dynamicData[truong.id] = val.format('YYYY-MM-DD');
                } else {
                    dynamicData[truong.id] = val;
                }
            }
        });

        const soVaoSo = incrementSoVaoSo(qd.soVanBangId);

        const success = addVanBang({
            quyetDinhId: qd.id,
            soVanBangId: qd.soVanBangId,
            soHieuVanBang: values.soHieuVanBang,
            soVaoSo,
            msv: values.msv,
            hoTen: values.hoTen,
            ngaySinh: values.ngaySinh.format('YYYY-MM-DD'),
            ...dynamicData
        });

        if (success) {
            setVisible(false);
            form.resetFields();
        }
    };

    const dynamicColumns = truongThongTinData.map((truong: any) => ({
        title: truong.tenTruong,
        dataIndex: truong.id,
        key: truong.id,
    }));

    const columns: any[] = [
        { title: 'Số Hiệu Văn Bằng', dataIndex: 'soHieuVanBang', key: 'soHieuVanBang', fixed: 'left', width: 140 },
        { title: 'Số Vào Sổ', dataIndex: 'soVaoSo', key: 'soVaoSo', width: 100 },
        { title: 'MSV', dataIndex: 'msv', key: 'msv', width: 120 },
        { title: 'Họ Tên', dataIndex: 'hoTen', key: 'hoTen', width: 150 },
        { title: 'Ngày Sinh', dataIndex: 'ngaySinh', key: 'ngaySinh', width: 120 },
        ...dynamicColumns,
        { title: 'Quyết Định', dataIndex: 'quyetDinhId', key: 'quyetDinhId', width: 150, render: (id: string) => quyetDinhData.find((q: any) => q.id === id)?.soQuyetDinh || 'N/A' },
        {
            title: 'Thao tác',
            key: 'action',
            fixed: 'right',
            width: 80,
            render: (_: any, record: any) => (
                <Popconfirm title="Xóa văn bằng?" onConfirm={() => deleteVanBang(record.id)}>
                    <Button danger type="text">Xóa</Button>
                </Popconfirm>
            ),
        },
    ];

    const renderDynamicInput = (type: string) => {
        switch (type) {
            case 'Number': return <InputNumber style={{ width: '100%' }} />;
            case 'Date': return <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />;
            default: return <Input />;
        }
    };

    return (
        <div>
            <div style={{ marginBottom: 16 }}>
                <Button type="primary" onClick={() => setVisible(true)}>Thêm Văn Bằng</Button>
            </div>
            <Table dataSource={data} columns={columns} rowKey="id" scroll={{ x: 'max-content' }} />

            <Modal title="Thêm Văn Bằng" visible={visible} onCancel={() => setVisible(false)} onOk={() => form.submit()} width={800}>
                <Form form={form} onFinish={handleCreate} layout="vertical">
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="quyetDinhId" label="Quyết Định Tốt Nghiệp" rules={[{ required: true }]}>
                                <Select>
                                    {quyetDinhData.map((q: any) => {
                                        const sb = soVanBangData.find((s: any) => s.id === q.soVanBangId);
                                        return <Select.Option key={q.id} value={q.id}>{q.soQuyetDinh} (Sổ năm {sb?.nam || '?'})</Select.Option>
                                    })}
                                </Select>
                            </Form.Item>
                            <Form.Item name="soHieuVanBang" label="Số Hiệu Văn Bằng" rules={[{ required: true }]}>
                                <Input />
                            </Form.Item>
                            <Form.Item name="msv" label="Mã Sinh Viên" rules={[{ required: true }]}>
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="hoTen" label="Họ Tên Sinh Viên" rules={[{ required: true }]}>
                                <Input />
                            </Form.Item>
                            <Form.Item name="ngaySinh" label="Ngày Sinh" rules={[{ required: true }]}>
                                <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
                            </Form.Item>
                        </Col>
                    </Row>

                    {truongThongTinData.length > 0 && <h3 style={{ marginTop: 16 }}>Thông tin bổ sung</h3>}
                    <Row gutter={16}>
                        {truongThongTinData.map((truong: any) => (
                            <Col span={12} key={truong.id}>
                                <Form.Item name={truong.id} label={truong.tenTruong} rules={[{ required: true }]}>
                                    {renderDynamicInput(truong.kieuDuLieu)}
                                </Form.Item>
                            </Col>
                        ))}
                    </Row>
                </Form>
            </Modal>
        </div>
    );
};
export default VanBangPage;
