import {
    Button,
    Card,
    Input,
    Modal,
    Popconfirm,
    Space,
    Table,
    Tag,
    message,
    Form,
    Alert,
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    EyeOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    HistoryOutlined,
} from '@ant-design/icons';
import { useModel } from 'umi';
import { useEffect, useState } from 'react';
import FormDonDangKy from './FormDonDangKy';
import { ChiTietDon, LichSuThaoTac } from './ChiTietDon';

const getTrangThaiTag = (trangThai: string) => {
    switch (trangThai) {
        case 'Approved':
            return <Tag color='green'>Đã duyệt</Tag>;
        case 'Rejected':
            return <Tag color='red'>Từ chối</Tag>;
        default:
            return <Tag color='orange'>Chờ duyệt</Tag>;
    }
};

const DonDangKyPage: React.FC = () => {
    const {
        danhSachDon,
        recordDon,
        setRecordDon,
        isEditDon,
        setIsEditDon,
        visibleFormDon,
        setVisibleFormDon,
        visibleChiTiet,
        setVisibleChiTiet,
        visibleLichSu,
        setVisibleLichSu,
        selectedRowKeys,
        setSelectedRowKeys,
        getData,
        xoaDon,
        duyetDon,
        tuChoiDon,
        duyetNhieu,
        tuChoiNhieu,
    } = useModel('donDangKy');

    const { danhSachCLB } = useModel('cauLacBo');

    const [visibleTuChoiModal, setVisibleTuChoiModal] = useState(false);
    const [visibleTuChoiNhieuModal, setVisibleTuChoiNhieuModal] = useState(false);
    const [formTuChoi] = Form.useForm();
    const [formTuChoiNhieu] = Form.useForm();
    const [tuChoiDonId, setTuChoiDonId] = useState<string>('');

    useEffect(() => {
        getData();
    }, []);

    const handleThemMoi = () => {
        setIsEditDon(false);
        setRecordDon(undefined);
        setVisibleFormDon(true);
    };

    const handleChinhSua = (rec: CauLacBo.DonDangKy) => {
        setIsEditDon(true);
        setRecordDon(rec);
        setVisibleFormDon(true);
    };

    const handleXemChiTiet = (rec: CauLacBo.DonDangKy) => {
        setRecordDon(rec);
        setVisibleChiTiet(true);
    };

    const handleXemLichSu = (rec: CauLacBo.DonDangKy) => {
        setRecordDon(rec);
        setVisibleLichSu(true);
    };

    const handleXoa = (id: string) => {
        xoaDon(id);
        message.success('Đã xóa đơn đăng ký!');
    };

    const handleDuyet = (id: string) => {
        duyetDon(id);
        message.success('Đã duyệt đơn đăng ký!');
    };

    const handleOpenTuChoi = (id: string) => {
        setTuChoiDonId(id);
        formTuChoi.resetFields();
        setVisibleTuChoiModal(true);
    };

    const handleXacNhanTuChoi = (values: any) => {
        tuChoiDon(tuChoiDonId, values.lyDoTuChoi);
        message.success('Đã từ chối đơn đăng ký!');
        setVisibleTuChoiModal(false);
    };

    const handleDuyetNhieu = () => {
        Modal.confirm({
            title: `Duyệt ${selectedRowKeys.length} đơn đã chọn?`,
            content: 'Tất cả đơn đăng ký được chọn sẽ chuyển sang trạng thái "Đã duyệt".',
            okText: 'Duyệt',
            cancelText: 'Hủy',
            onOk: () => {
                duyetNhieu(selectedRowKeys);
                message.success(`Đã duyệt ${selectedRowKeys.length} đơn!`);
            },
        });
    };

    const handleOpenTuChoiNhieu = () => {
        formTuChoiNhieu.resetFields();
        setVisibleTuChoiNhieuModal(true);
    };

    const handleXacNhanTuChoiNhieu = (values: any) => {
        tuChoiNhieu(selectedRowKeys, values.lyDoTuChoi);
        message.success(`Đã từ chối ${selectedRowKeys.length} đơn!`);
        setVisibleTuChoiNhieuModal(false);
    };

    const rowSelection = {
        selectedRowKeys,
        onChange: (keys: any) => setSelectedRowKeys(keys as string[]),
        getCheckboxProps: (rec: CauLacBo.DonDangKy) => ({
            disabled: rec.trangThai !== 'Pending',
        }),
    };

    const columns = [
        {
            title: 'Họ tên',
            dataIndex: 'hoTen',
            key: 'hoTen',
            width: 140,
            sorter: (a: CauLacBo.DonDangKy, b: CauLacBo.DonDangKy) => a.hoTen.localeCompare(b.hoTen),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            width: 170,
            ellipsis: true,
        },
        {
            title: 'SĐT',
            dataIndex: 'soDienThoai',
            key: 'soDienThoai',
            width: 110,
        },
        {
            title: 'Giới tính',
            dataIndex: 'gioiTinh',
            key: 'gioiTinh',
            width: 85,
            filters: [
                { text: 'Nam', value: 'Nam' },
                { text: 'Nữ', value: 'Nữ' },
                { text: 'Khác', value: 'Khác' },
            ],
            onFilter: (value: any, rec: CauLacBo.DonDangKy) => rec.gioiTinh === value,
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'diaChi',
            key: 'diaChi',
            width: 140,
            ellipsis: true,
        },
        {
            title: 'Sở trường',
            dataIndex: 'soTruong',
            key: 'soTruong',
            width: 160,
            ellipsis: true,
        },
        {
            title: 'Câu lạc bộ',
            dataIndex: 'tenCLB',
            key: 'tenCLB',
            width: 130,
            filters: danhSachCLB.map((c: CauLacBo.CLBRecord) => ({ text: c.tenCLB, value: c.tenCLB })),
            onFilter: (value: any, rec: CauLacBo.DonDangKy) => rec.tenCLB === value,
        },
        {
            title: 'Lý do đăng ký',
            dataIndex: 'lyDoDangKy',
            key: 'lyDoDangKy',
            width: 180,
            ellipsis: true,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'trangThai',
            key: 'trangThai',
            width: 110,
            filters: [
                { text: 'Chờ duyệt', value: 'Pending' },
                { text: 'Đã duyệt', value: 'Approved' },
                { text: 'Từ chối', value: 'Rejected' },
            ],
            onFilter: (value: any, rec: CauLacBo.DonDangKy) => rec.trangThai === value,
            render: (val: string) => getTrangThaiTag(val),
        },
        {
            title: 'Ghi chú',
            dataIndex: 'ghiChu',
            key: 'ghiChu',
            width: 140,
            ellipsis: true,
            render: (val: string) => val || '—',
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 250,
            fixed: 'right' as const,
            render: (_: any, rec: CauLacBo.DonDangKy) => (
                <Space size={2}>
                    <Button type='link' icon={<EyeOutlined />} size='small' onClick={() => handleXemChiTiet(rec)}>Chi tiết</Button>
                    <Button type='link' icon={<EditOutlined />} size='small' onClick={() => handleChinhSua(rec)}>Sửa</Button>
                    {rec.trangThai === 'Pending' && (
                        <>
                            <Popconfirm title='Duyệt đơn này?' onConfirm={() => handleDuyet(rec.id)} okText='Duyệt' cancelText='Hủy'>
                                <Button type='link' size='small' style={{ color: 'green' }}>Duyệt</Button>
                            </Popconfirm>
                            <Button type='link' danger size='small' onClick={() => handleOpenTuChoi(rec.id)}>Từ chối</Button>
                        </>
                    )}
                    <Button type='link' size='small' onClick={() => handleXemLichSu(rec)}>Lịch sử</Button>
                    <Popconfirm title='Xóa đơn này?' onConfirm={() => handleXoa(rec.id)} okText='Xóa' cancelText='Hủy'>
                        <Button type='link' danger size='small'>Xóa</Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const hasSelected = selectedRowKeys.length > 0;

    return (
        <div>
            <Card title='Quản lý đơn đăng ký thành viên'>
                {hasSelected && (
                    <Alert
                        type='info'
                        showIcon
                        style={{ marginBottom: 16 }}
                        message={
                            <Space>
                                <span>Đã chọn <strong>{selectedRowKeys.length}</strong> đơn</span>
                                <Button type='primary' size='small' onClick={handleDuyetNhieu}>
                                    Duyệt {selectedRowKeys.length} đơn đã chọn
                                </Button>
                                <Button danger size='small' onClick={handleOpenTuChoiNhieu}>
                                    Không duyệt {selectedRowKeys.length} đơn đã chọn
                                </Button>
                                <Button size='small' onClick={() => setSelectedRowKeys([])}>Bỏ chọn</Button>
                            </Space>
                        }
                    />
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
                    <Button type='primary' icon={<PlusOutlined />} onClick={handleThemMoi}>
                        Thêm đơn đăng ký
                    </Button>
                </div>

                <Table
                    columns={columns as any}
                    dataSource={danhSachDon}
                    rowKey='id'
                    rowSelection={rowSelection}
                    pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Tổng: ${total}` }}
                    bordered
                    scroll={{ x: 1600 }}
                    size='middle'
                />
            </Card>

            {/* Modal Thêm/Sửa */}
            <Modal
                title={isEditDon ? 'Chỉnh sửa đơn đăng ký' : 'Thêm đơn đăng ký mới'}
                visible={visibleFormDon}
                onCancel={() => setVisibleFormDon(false)}
                footer={null}
                destroyOnClose
                width={650}
            >
                <FormDonDangKy />
            </Modal>

            {/* Modal Chi tiết */}
            <Modal
                title={`Chi tiết đơn đăng ký - ${recordDon?.hoTen || ''}`}
                visible={visibleChiTiet}
                onCancel={() => setVisibleChiTiet(false)}
                footer={null}
                destroyOnClose
                width={700}
            >
                {recordDon && <ChiTietDon record={recordDon} />}
            </Modal>

            {/* Modal Lịch sử */}
            <Modal
                title={`Lịch sử thao tác - ${recordDon?.hoTen || ''}`}
                visible={visibleLichSu}
                onCancel={() => setVisibleLichSu(false)}
                footer={null}
                destroyOnClose
                width={550}
            >
                {recordDon && <LichSuThaoTac lichSu={recordDon.lichSu} />}
            </Modal>

            {/* Modal Từ chối 1 */}
            <Modal
                title='Từ chối đơn đăng ký'
                visible={visibleTuChoiModal}
                onCancel={() => setVisibleTuChoiModal(false)}
                footer={null}
                destroyOnClose
            >
                <Form form={formTuChoi} layout='vertical' onFinish={handleXacNhanTuChoi}>
                    <Form.Item
                        label='Lý do từ chối'
                        name='lyDoTuChoi'
                        rules={[{ required: true, message: 'Bắt buộc nhập lý do từ chối!' }]}
                    >
                        <Input.TextArea rows={3} placeholder='Nhập lý do từ chối...' />
                    </Form.Item>
                    <div style={{ textAlign: 'right' }}>
                        <Space>
                            <Button onClick={() => setVisibleTuChoiModal(false)}>Hủy</Button>
                            <Button type='primary' danger htmlType='submit'>Xác nhận từ chối</Button>
                        </Space>
                    </div>
                </Form>
            </Modal>

            {/* Modal Từ chối nhiều */}
            <Modal
                title={`Từ chối ${selectedRowKeys.length} đơn đăng ký`}
                visible={visibleTuChoiNhieuModal}
                onCancel={() => setVisibleTuChoiNhieuModal(false)}
                footer={null}
                destroyOnClose
            >
                <Form form={formTuChoiNhieu} layout='vertical' onFinish={handleXacNhanTuChoiNhieu}>
                    <Form.Item
                        label='Lý do từ chối (áp dụng cho tất cả)'
                        name='lyDoTuChoi'
                        rules={[{ required: true, message: 'Bắt buộc nhập lý do từ chối!' }]}
                    >
                        <Input.TextArea rows={3} placeholder='Nhập lý do...' />
                    </Form.Item>
                    <div style={{ textAlign: 'right' }}>
                        <Space>
                            <Button onClick={() => setVisibleTuChoiNhieuModal(false)}>Hủy</Button>
                            <Button type='primary' danger htmlType='submit'>Xác nhận từ chối</Button>
                        </Space>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default DonDangKyPage;
