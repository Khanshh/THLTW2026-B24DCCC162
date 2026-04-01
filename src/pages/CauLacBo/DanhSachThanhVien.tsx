import { Button, Form, Input, Modal, Popconfirm, Select, Table, Tag, DatePicker, message, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { useState } from 'react';
import moment from 'moment';

const DanhSachThanhVien: React.FC = () => {
    const { record, themThanhVien, xoaThanhVien, chinhSuaThanhVien } = useModel('cauLacBo');
    const [visibleFormTV, setVisibleFormTV] = useState(false);
    const [isEditTV, setIsEditTV] = useState(false);
    const [editingTV, setEditingTV] = useState<CauLacBo.ThanhVien>();
    const [form] = Form.useForm();
    const [searchText, setSearchText] = useState('');

    if (!record) return null;

    const dsThanhVien = record.thanhVien || [];

    const filteredMembers = dsThanhVien.filter(
        (tv: CauLacBo.ThanhVien) =>
            tv.hoTen.toLowerCase().includes(searchText.toLowerCase()) ||
            tv.maSV.toLowerCase().includes(searchText.toLowerCase()) ||
            tv.email.toLowerCase().includes(searchText.toLowerCase()),
    );

    const handleThemTV = () => {
        setIsEditTV(false);
        setEditingTV(undefined);
        form.resetFields();
        form.setFieldsValue({ vaiTro: 'Thành viên', ngayThamGia: moment() });
        setVisibleFormTV(true);
    };

    const handleEditTV = (tv: CauLacBo.ThanhVien) => {
        setIsEditTV(true);
        setEditingTV(tv);
        form.setFieldsValue({ ...tv, ngayThamGia: tv.ngayThamGia ? moment(tv.ngayThamGia) : moment() });
        setVisibleFormTV(true);
    };

    const handleSubmitTV = (values: any) => {
        const payload: CauLacBo.ThanhVien = {
            id: isEditTV && editingTV ? editingTV.id : '',
            hoTen: values.hoTen,
            maSV: values.maSV,
            email: values.email,
            soDienThoai: values.soDienThoai,
            ngayThamGia: values.ngayThamGia ? values.ngayThamGia.format('YYYY-MM-DD') : '',
            vaiTro: values.vaiTro,
        };

        if (isEditTV) {
            chinhSuaThanhVien(record.id, payload);
            message.success('Đã cập nhật!');
        } else {
            themThanhVien(record.id, payload);
            message.success('Đã thêm thành viên!');
        }
        setVisibleFormTV(false);
    };

    const columns = [
        { title: 'STT', key: 'index', width: 55, render: (_: any, __: any, index: number) => index + 1 },
        {
            title: 'Họ tên', dataIndex: 'hoTen', key: 'hoTen',
            sorter: (a: CauLacBo.ThanhVien, b: CauLacBo.ThanhVien) => a.hoTen.localeCompare(b.hoTen),
        },
        {
            title: 'Mã SV', dataIndex: 'maSV', key: 'maSV',
            sorter: (a: CauLacBo.ThanhVien, b: CauLacBo.ThanhVien) => a.maSV.localeCompare(b.maSV),
        },
        { title: 'Email', dataIndex: 'email', key: 'email' },
        { title: 'SĐT', dataIndex: 'soDienThoai', key: 'soDienThoai' },
        {
            title: 'Ngày tham gia', dataIndex: 'ngayThamGia', key: 'ngayThamGia',
            sorter: (a: CauLacBo.ThanhVien, b: CauLacBo.ThanhVien) => a.ngayThamGia.localeCompare(b.ngayThamGia),
            render: (val: string) => (val ? moment(val).format('DD/MM/YYYY') : ''),
        },
        {
            title: 'Vai trò', dataIndex: 'vaiTro', key: 'vaiTro',
            filters: [
                { text: 'Chủ nhiệm', value: 'Chủ nhiệm' },
                { text: 'Phó chủ nhiệm', value: 'Phó chủ nhiệm' },
                { text: 'Thư ký', value: 'Thư ký' },
                { text: 'Thành viên', value: 'Thành viên' },
            ],
            onFilter: (value: any, rec: CauLacBo.ThanhVien) => rec.vaiTro === value,
        },
        {
            title: 'Thao tác', key: 'action', width: 120,
            render: (_: any, tv: CauLacBo.ThanhVien) => (
                <Space>
                    <Button type='link' size='small' onClick={() => handleEditTV(tv)}>Sửa</Button>
                    <Popconfirm
                        title='Xóa thành viên này?'
                        onConfirm={() => { xoaThanhVien(record.id, tv.id); message.success('Đã xóa!'); }}
                        okText='Xóa' cancelText='Hủy'
                    >
                        <Button type='link' danger size='small'>Xóa</Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <Input.Search
                    placeholder='Tìm kiếm...'
                    allowClear
                    onChange={(e) => setSearchText(e.target.value)}
                    style={{ width: 280 }}
                />
                <Button type='primary' icon={<PlusOutlined />} onClick={handleThemTV}>
                    Thêm thành viên
                </Button>
            </div>

            <Table
                columns={columns as any}
                dataSource={filteredMembers}
                rowKey='id'
                pagination={{ pageSize: 5, showTotal: (total) => `Tổng: ${total}` }}
                size='small'
                bordered
            />

            <Modal
                title={isEditTV ? 'Sửa thành viên' : 'Thêm thành viên'}
                visible={visibleFormTV}
                onCancel={() => setVisibleFormTV(false)}
                footer={null}
                destroyOnClose
            >
                <Form form={form} layout='vertical' onFinish={handleSubmitTV}>
                    <Form.Item label='Họ tên' name='hoTen' rules={[{ required: true, message: 'Nhập họ tên!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label='Mã SV' name='maSV' rules={[{ required: true, message: 'Nhập mã SV!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label='Email' name='email' rules={[{ required: true }, { type: 'email', message: 'Email không hợp lệ!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item label='SĐT' name='soDienThoai'>
                        <Input />
                    </Form.Item>
                    <Form.Item label='Ngày tham gia' name='ngayThamGia' rules={[{ required: true }]}>
                        <DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
                    </Form.Item>
                    <Form.Item label='Vai trò' name='vaiTro' rules={[{ required: true }]}>
                        <Select options={[
                            { value: 'Chủ nhiệm', label: 'Chủ nhiệm' },
                            { value: 'Phó chủ nhiệm', label: 'Phó chủ nhiệm' },
                            { value: 'Thư ký', label: 'Thư ký' },
                            { value: 'Thành viên', label: 'Thành viên' },
                        ]} />
                    </Form.Item>
                    <div style={{ textAlign: 'right' }}>
                        <Space>
                            <Button onClick={() => setVisibleFormTV(false)}>Hủy</Button>
                            <Button type='primary' htmlType='submit'>{isEditTV ? 'Cập nhật' : 'Thêm'}</Button>
                        </Space>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default DanhSachThanhVien;
