import { Button, Card, Select, Table, Tag, message, Modal, Form, Alert, Space, Input } from 'antd';
import { SwapOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { useEffect, useState } from 'react';
import moment from 'moment';

const ThanhVienCLBPage: React.FC = () => {
    const { danhSachDon, selectedRowKeys, setSelectedRowKeys, getData, chuyenCLB } = useModel('donDangKy');
    const { danhSachCLB } = useModel('cauLacBo');

    const [filterCLBId, setFilterCLBId] = useState<string>('all');
    const [visibleChuyenCLB, setVisibleChuyenCLB] = useState(false);
    const [chuyenCLBMode, setChuyenCLBMode] = useState<'single' | 'batch'>('single');
    const [singleMemberId, setSingleMemberId] = useState<string>('');
    const [formChuyenCLB] = Form.useForm();
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        getData();
    }, []);

    const approvedMembers = danhSachDon.filter((don: CauLacBo.DonDangKy) => don.trangThai === 'Approved');

    const filteredMembers = filterCLBId === 'all'
        ? approvedMembers
        : approvedMembers.filter((don: CauLacBo.DonDangKy) => don.cauLacBoId === filterCLBId);

    const displayMembers = filteredMembers.filter(
        (don: CauLacBo.DonDangKy) =>
            don.hoTen.toLowerCase().includes(searchText.toLowerCase()) ||
            don.email.toLowerCase().includes(searchText.toLowerCase()) ||
            don.soDienThoai.includes(searchText),
    );

    const handleChuyenCLBSingle = (id: string) => {
        setSingleMemberId(id);
        setChuyenCLBMode('single');
        formChuyenCLB.resetFields();
        setVisibleChuyenCLB(true);
    };

    const handleChuyenCLBBatch = () => {
        setChuyenCLBMode('batch');
        formChuyenCLB.resetFields();
        setVisibleChuyenCLB(true);
    };

    const handleXacNhanChuyen = (values: any) => {
        const clb = danhSachCLB.find((c: CauLacBo.CLBRecord) => c.id === values.newCauLacBoId);
        if (!clb) return;
        const ids = chuyenCLBMode === 'single' ? [singleMemberId] : selectedRowKeys;
        chuyenCLB(ids, values.newCauLacBoId, clb.tenCLB);
        message.success(`Đã chuyển ${ids.length} thành viên sang ${clb.tenCLB}`);
        setVisibleChuyenCLB(false);
        setSelectedRowKeys([]);
    };

    const getSelectedNames = () => {
        const ids = chuyenCLBMode === 'single' ? [singleMemberId] : selectedRowKeys;
        return approvedMembers.filter((m: CauLacBo.DonDangKy) => ids.includes(m.id)).map((m: CauLacBo.DonDangKy) => m.hoTen);
    };

    const rowSelection = {
        selectedRowKeys,
        onChange: (keys: any) => setSelectedRowKeys(keys as string[]),
    };

    const clbOptions = [
        { value: 'all', label: 'Tất cả CLB' },
        ...danhSachCLB.map((c: CauLacBo.CLBRecord) => ({ value: c.id, label: c.tenCLB })),
    ];

    const clbChuyenOptions = danhSachCLB
        .filter((c: CauLacBo.CLBRecord) => c.hoatDong)
        .map((c: CauLacBo.CLBRecord) => ({ value: c.id, label: c.tenCLB }));

    const columns = [
        {
            title: 'Họ tên',
            dataIndex: 'hoTen',
            key: 'hoTen',
            sorter: (a: CauLacBo.DonDangKy, b: CauLacBo.DonDangKy) => a.hoTen.localeCompare(b.hoTen),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            ellipsis: true,
        },
        {
            title: 'SĐT',
            dataIndex: 'soDienThoai',
            key: 'soDienThoai',
            width: 120,
        },
        {
            title: 'Giới tính',
            dataIndex: 'gioiTinh',
            key: 'gioiTinh',
            width: 90,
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
            ellipsis: true,
        },
        {
            title: 'Sở trường',
            dataIndex: 'soTruong',
            key: 'soTruong',
            ellipsis: true,
        },
        {
            title: 'Câu lạc bộ',
            dataIndex: 'tenCLB',
            key: 'tenCLB',
            width: 140,
        },
        {
            title: 'Ngày đăng ký',
            dataIndex: 'ngayDangKy',
            key: 'ngayDangKy',
            width: 120,
            sorter: (a: CauLacBo.DonDangKy, b: CauLacBo.DonDangKy) => a.ngayDangKy.localeCompare(b.ngayDangKy),
            render: (val: string) => (val ? moment(val).format('DD/MM/YYYY') : ''),
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 100,
            render: (_: any, rec: CauLacBo.DonDangKy) => (
                <Button type='link' size='small' onClick={() => handleChuyenCLBSingle(rec.id)}>
                    Đổi CLB
                </Button>
            ),
        },
    ];

    const hasSelected = selectedRowKeys.length > 0;

    return (
        <div>
            <Card title='Quản lý thành viên Câu lạc bộ'>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
                    <Space>
                        <span>Lọc CLB:</span>
                        <Select
                            value={filterCLBId}
                            onChange={(val) => setFilterCLBId(val)}
                            options={clbOptions}
                            style={{ width: 200 }}
                        />
                        <Input.Search
                            placeholder='Tìm theo tên, email, SĐT...'
                            allowClear
                            onChange={(e) => setSearchText(e.target.value)}
                            style={{ width: 250 }}
                        />
                    </Space>
                    <span>Tổng: {displayMembers.length} thành viên (Approved)</span>
                </div>

                {hasSelected && (
                    <Alert
                        type='info'
                        showIcon
                        style={{ marginBottom: 16 }}
                        message={
                            <Space>
                                <span>Đã chọn <strong>{selectedRowKeys.length}</strong> thành viên</span>
                                <Button type='primary' size='small' onClick={handleChuyenCLBBatch}>
                                    Chuyển CLB cho {selectedRowKeys.length} thành viên
                                </Button>
                                <Button size='small' onClick={() => setSelectedRowKeys([])}>Bỏ chọn</Button>
                            </Space>
                        }
                    />
                )}

                <Table
                    columns={columns as any}
                    dataSource={displayMembers}
                    rowKey='id'
                    rowSelection={rowSelection}
                    pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Tổng: ${total}` }}
                    bordered
                    scroll={{ x: 1100 }}
                    size='middle'
                />
            </Card>

            <Modal
                title={`Chuyển CLB cho ${chuyenCLBMode === 'single' ? '1' : selectedRowKeys.length} thành viên`}
                visible={visibleChuyenCLB}
                onCancel={() => setVisibleChuyenCLB(false)}
                footer={null}
                destroyOnClose
                width={500}
            >
                <div style={{ marginBottom: 16 }}>
                    <div style={{ marginBottom: 8 }}>Thành viên được chuyển:</div>
                    {getSelectedNames().map((name: string, idx: number) => (
                        <Tag key={idx} style={{ marginBottom: 4 }}>{name}</Tag>
                    ))}
                </div>

                <Form form={formChuyenCLB} layout='vertical' onFinish={handleXacNhanChuyen}>
                    <Form.Item
                        label='Chọn CLB muốn chuyển đến'
                        name='newCauLacBoId'
                        rules={[{ required: true, message: 'Vui lòng chọn CLB!' }]}
                    >
                        <Select options={clbChuyenOptions} placeholder='Chọn CLB mới' showSearch optionFilterProp='label' />
                    </Form.Item>
                    <div style={{ textAlign: 'right' }}>
                        <Space>
                            <Button onClick={() => setVisibleChuyenCLB(false)}>Hủy</Button>
                            <Button type='primary' htmlType='submit'>Xác nhận chuyển</Button>
                        </Space>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default ThanhVienCLBPage;
