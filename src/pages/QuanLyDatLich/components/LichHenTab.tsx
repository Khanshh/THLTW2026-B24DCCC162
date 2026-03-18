import React, { useState } from 'react';
import {
    Table,
    Button,
    Modal,
    Form,
    Input,
    Select,
    Space,
    message,
    Popconfirm,
    TimePicker,
    DatePicker,
    Rate,
} from 'antd';
import {
    PlusOutlined,
    DeleteOutlined,
    StarOutlined,
} from '@ant-design/icons';
import moment from 'moment';
import { LichHen, NhanVien, DichVu, DanhGia, TRANG_THAI_LIST, TrangThaiLichHen } from '../types';

const { Option } = Select;
const { TextArea } = Input;

const LichHenTab = ({
    data,
    setData,
    nhanViens,
    dichVus,
    danhGias,
    onAddDanhGia,
}: {
    data: LichHen[];
    setData: React.Dispatch<React.SetStateAction<LichHen[]>>;
    nhanViens: NhanVien[];
    dichVus: DichVu[];
    danhGias: DanhGia[];
    onAddDanhGia: (dg: DanhGia) => void;
}) => {
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    // Modal Đánh giá
    const [ratingVisible, setRatingVisible] = useState(false);
    const [targetLichHen, setTargetLichHen] = useState<LichHen | null>(null);
    const [ratingForm] = Form.useForm();

    const handleOpenAdd = () => {
        form.resetFields();
        form.setFieldsValue({ ngayHen: moment(), trangThai: 'Chờ duyệt' });
        setVisible(true);
    };

    const handleOk = () => {
        form.validateFields().then((values) => {
            const { khachHang, soDienThoai, nhanVienId, dichVuId, ngayHen, gioHen, trangThai } = values;
            const targetNgay = ngayHen.format('YYYY-MM-DD');
            const targetGio = gioHen.format('HH:mm');

            // --- Kiểm tra trùng lịch ---
            const dv = dichVus.find((d) => d.id === dichVuId);
            const duration = dv?.thoiGianThucHien || 30;
            const startTarget = moment(`${targetNgay} ${targetGio}`, 'YYYY-MM-DD HH:mm');
            const endTarget = moment(startTarget).add(duration, 'minutes');

            const isOverlapping = data.some((lh) => {
                if (lh.nhanVienId !== nhanVienId || lh.ngayHen !== targetNgay || lh.trangThai === 'Hủy')
                    return false;

                const dvHienTai = dichVus.find((d) => d.id === lh.dichVuId);
                const durHienTai = dvHienTai?.thoiGianThucHien || 30;
                const startHienTai = moment(`${lh.ngayHen} ${lh.gioHen}`, 'YYYY-MM-DD HH:mm');
                const endHienTai = moment(startHienTai).add(durHienTai, 'minutes');

                return startTarget.isBefore(endHienTai) && endTarget.isAfter(startHienTai);
            });

            if (isOverlapping) {
                message.error('Nhân viên này đã có lịch hẹn trùng hoặc quá gần trong thời gian này!');
                return;
            }

            // --- Kiểm tra số khách tối đa ---
            const nv = nhanViens.find((n) => n.id === nhanVienId);
            const soKhachCungNgay = data.filter(
                (lh) => lh.nhanVienId === nhanVienId && lh.ngayHen === targetNgay && lh.trangThai !== 'Hủy',
            ).length;
            if (nv && soKhachCungNgay >= nv.soKhachToiDa) {
                message.error(
                    `Nhân viên ${nv.tenNhanVien} đã đạt giới hạn ${nv.soKhachToiDa} khách trong ngày này!`,
                );
                return;
            }

            const newLich: LichHen = {
                id: Date.now().toString(),
                khachHang,
                soDienThoai,
                nhanVienId,
                dichVuId,
                ngayHen: targetNgay,
                gioHen: targetGio,
                trangThai,
            };

            setData([newLich, ...data]);
            message.success('Đặt lịch thành công');
            setVisible(false);
        });
    };

    const handleChangeStatus = (id: string, newStatus: TrangThaiLichHen) => {
        setData(data.map((item) => (item.id === id ? { ...item, trangThai: newStatus } : item)));
        message.success('Đã cập nhật trạng thái');
    };

    const handleOpenRating = (record: LichHen) => {
        setTargetLichHen(record);
        ratingForm.resetFields();
        setRatingVisible(true);
    };

    const handleOkRating = () => {
        ratingForm.validateFields().then((values) => {
            if (!targetLichHen) return;

            const newRating: DanhGia = {
                id: Date.now().toString(),
                lichHenId: targetLichHen.id,
                nhanVienId: targetLichHen.nhanVienId,
                khachHang: targetLichHen.khachHang,
                sao: values.sao,
                noiDung: values.noiDung,
                thoiGian: moment().format('YYYY-MM-DD HH:mm'),
            };

            onAddDanhGia(newRating);
            message.success('Cảm ơn bạn đã đánh giá!');
            setRatingVisible(false);
        });
    };

    const columns = [
        { title: 'Khách Hàng', dataIndex: 'khachHang', key: 'khachHang' },
        { title: 'Số Điện Thoại', dataIndex: 'soDienThoai', key: 'soDienThoai' },
        {
            title: 'Nhân Viên',
            dataIndex: 'nhanVienId',
            render: (id: string) => nhanViens.find((n) => n.id === id)?.tenNhanVien,
        },
        {
            title: 'Dịch Vụ',
            dataIndex: 'dichVuId',
            render: (id: string) => dichVus.find((d) => d.id === id)?.tenDichVu,
        },
        {
            title: 'Thời Gian',
            render: (_: any, r: LichHen) => `${r.gioHen} - ${r.ngayHen}`,
        },
        {
            title: 'Trạng Thái',
            dataIndex: 'trangThai',
            render: (status: TrangThaiLichHen, record: LichHen) => (
                <Select
                    value={status}
                    style={{ width: 120 }}
                    onChange={(val) => handleChangeStatus(record.id, val)}
                >
                    {TRANG_THAI_LIST.map((s) => (
                        <Option key={s} value={s}>
                            {s}
                        </Option>
                    ))}
                </Select>
            ),
        },
        {
            title: 'Hành động',
            render: (_: any, record: LichHen) => (
                <Space>
                    {record.trangThai === 'Hoàn thành' &&
                        !danhGias.some((d) => d.lichHenId === record.id) && (
                            <Button
                                icon={<StarOutlined />}
                                type="primary"
                                ghost
                                size="small"
                                onClick={() => handleOpenRating(record)}
                            >
                                Đánh giá
                            </Button>
                        )}
                    <Popconfirm
                        title="Xoá lịch hẹn này?"
                        onConfirm={() => setData(data.filter((d) => d.id !== record.id))}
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
                Đặt Lịch Mới
            </Button>
            <Table dataSource={data} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />

            {/* Modal Đặt lịch */}
            <Modal
                title="Đặt Lịch Hẹn Mới"
                visible={visible}
                onOk={handleOk}
                onCancel={() => setVisible(false)}
                width={500}
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="khachHang" label="Tên Khách Hàng" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="soDienThoai" label="Số Điện Thoại" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="nhanVienId" label="Chọn Nhân Viên" rules={[{ required: true }]}>
                        <Select placeholder="Chọn nhân viên phục vụ">
                            {nhanViens.map((nv) => (
                                <Option key={nv.id} value={nv.id}>
                                    {nv.tenNhanVien} (Tối đa: {nv.soKhachToiDa})
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="dichVuId" label="Chọn Dịch Vụ" rules={[{ required: true }]}>
                        <Select placeholder="Chọn loại dịch vụ">
                            {dichVus.map((dv) => (
                                <Option key={dv.id} value={dv.id}>
                                    {dv.tenDichVu} ({dv.thoiGianThucHien} phút - {dv.gia.toLocaleString()}đ)
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Space>
                        <Form.Item name="ngayHen" label="Ngày Hẹn" rules={[{ required: true }]}>
                            <DatePicker format="YYYY-MM-DD" />
                        </Form.Item>
                        <Form.Item name="gioHen" label="Giờ Hẹn" rules={[{ required: true }]}>
                            <TimePicker format="HH:mm" />
                        </Form.Item>
                    </Space>
                    <Form.Item name="trangThai" label="Trạng thái ban đầu">
                        <Select>
                            {TRANG_THAI_LIST.map((s) => (
                                <Option key={s} value={s}>
                                    {s}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>

            {/* Modal Đánh giá */}
            <Modal
                title="Đánh giá dịch vụ"
                visible={ratingVisible}
                onOk={handleOkRating}
                onCancel={() => setRatingVisible(false)}
            >
                <Form form={ratingForm} layout="vertical">
                    <p>
                        Bạn đang đánh giá dịch vụ cho khách hàng: <b>{targetLichHen?.khachHang}</b>
                    </p>
                    <Form.Item name="sao" label="Mức độ hài lòng" rules={[{ required: true }]}>
                        <Rate />
                    </Form.Item>
                    <Form.Item name="noiDung" label="Nội dung nhận xét" rules={[{ required: true }]}>
                        <TextArea rows={4} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default LichHenTab;
