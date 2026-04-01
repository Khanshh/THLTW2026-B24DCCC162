import { Avatar, Button, Card, Input, Modal, Popconfirm, Space, Table, Tag, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, TeamOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { useEffect, useState, useRef } from 'react';
import moment from 'moment';
import FormCLB from './FormCLB';
import DanhSachThanhVien from './DanhSachThanhVien';

const CauLacBoPage: React.FC = () => {
    const {
        danhSachCLB,
        record,
        setRecord,
        setIsEdit,
        visibleForm,
        setVisibleForm,
        visibleThanhVien,
        setVisibleThanhVien,
        getData,
        xoaCLB,
    } = useModel('cauLacBo');

    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        getData();
    }, []);

    const handleThemMoi = () => {
        setIsEdit(false);
        setRecord(undefined);
        setVisibleForm(true);
    };

    const handleChinhSua = (rec: CauLacBo.CLBRecord) => {
        setIsEdit(true);
        setRecord(rec);
        setVisibleForm(true);
    };

    const handleXoa = (id: string) => {
        xoaCLB(id);
        message.success('Đã xóa CLB thành công!');
    };

    const handleXemThanhVien = (rec: CauLacBo.CLBRecord) => {
        setRecord(rec);
        setVisibleThanhVien(true);
    };

    // Lọc theo search
    const filteredData = danhSachCLB.filter(
        (clb: CauLacBo.CLBRecord) =>
            clb.tenCLB.toLowerCase().includes(searchText.toLowerCase()) ||
            clb.chuNhiem.toLowerCase().includes(searchText.toLowerCase()),
    );

    const columns = [
        {
            title: 'Ảnh đại diện',
            dataIndex: 'anhDaiDien',
            key: 'anhDaiDien',
            width: 90,
            render: (url: string) => <Avatar src={url} size={45} shape='square' />,
        },
        {
            title: 'Tên câu lạc bộ',
            dataIndex: 'tenCLB',
            key: 'tenCLB',
            sorter: (a: CauLacBo.CLBRecord, b: CauLacBo.CLBRecord) => a.tenCLB.localeCompare(b.tenCLB),
        },
        {
            title: 'Ngày thành lập',
            dataIndex: 'ngayThanhLap',
            key: 'ngayThanhLap',
            width: 130,
            sorter: (a: CauLacBo.CLBRecord, b: CauLacBo.CLBRecord) => a.ngayThanhLap.localeCompare(b.ngayThanhLap),
            render: (val: string) => (val ? moment(val).format('DD/MM/YYYY') : ''),
        },
        {
            title: 'Mô tả',
            dataIndex: 'moTa',
            key: 'moTa',
            width: 250,
            ellipsis: true,
            render: (html: string) => <div dangerouslySetInnerHTML={{ __html: html }} style={{ maxHeight: 50, overflow: 'hidden' }} />,
        },
        {
            title: 'Chủ nhiệm',
            dataIndex: 'chuNhiem',
            key: 'chuNhiem',
            sorter: (a: CauLacBo.CLBRecord, b: CauLacBo.CLBRecord) => a.chuNhiem.localeCompare(b.chuNhiem),
        },
        {
            title: 'Thành viên',
            key: 'soThanhVien',
            width: 100,
            sorter: (a: CauLacBo.CLBRecord, b: CauLacBo.CLBRecord) => a.thanhVien.length - b.thanhVien.length,
            render: (_: any, rec: CauLacBo.CLBRecord) => rec.thanhVien?.length || 0,
        },
        {
            title: 'Hoạt động',
            dataIndex: 'hoatDong',
            key: 'hoatDong',
            width: 100,
            filters: [
                { text: 'Có', value: true },
                { text: 'Không', value: false },
            ],
            onFilter: (value: any, rec: CauLacBo.CLBRecord) => rec.hoatDong === value,
            render: (val: boolean) => (val ? <Tag color='green'>Có</Tag> : <Tag color='red'>Không</Tag>),
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 150,
            render: (_: any, rec: CauLacBo.CLBRecord) => (
                <Space>
                    <Button type='link' icon={<EditOutlined />} onClick={() => handleChinhSua(rec)} size='small'>Sửa</Button>
                    <Button type='link' icon={<TeamOutlined />} onClick={() => handleXemThanhVien(rec)} size='small'>TV</Button>
                    <Popconfirm title='Xóa CLB này?' onConfirm={() => handleXoa(rec.id)} okText='Xóa' cancelText='Hủy'>
                        <Button type='link' danger icon={<DeleteOutlined />} size='small'>Xóa</Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Card title='Quản lý Câu lạc bộ'>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                    <Input.Search
                        placeholder='Tìm kiếm theo tên CLB, chủ nhiệm...'
                        allowClear
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{ width: 350 }}
                    />
                    <Button type='primary' icon={<PlusOutlined />} onClick={handleThemMoi}>
                        Thêm CLB
                    </Button>
                </div>
                <Table
                    columns={columns as any}
                    dataSource={filteredData}
                    rowKey='id'
                    pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Tổng: ${total}` }}
                    bordered
                    scroll={{ x: 1000 }}
                    size='middle'
                />
            </Card>

            <Modal
                title={visibleForm && record ? 'Chỉnh sửa CLB' : 'Thêm CLB mới'}
                visible={visibleForm}
                onCancel={() => setVisibleForm(false)}
                footer={null}
                destroyOnClose
                width={600}
            >
                <FormCLB />
            </Modal>

            <Modal
                title={`Danh sách thành viên - ${record?.tenCLB || ''}`}
                visible={visibleThanhVien}
                onCancel={() => setVisibleThanhVien(false)}
                footer={null}
                destroyOnClose
                width={1000}
            >
                <DanhSachThanhVien />
            </Modal>
        </div>
    );
};

export default CauLacBoPage;
