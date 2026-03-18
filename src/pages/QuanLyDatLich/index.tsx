import React, { useState } from 'react';
import { Tabs, Card } from 'antd';
import {
    CalendarOutlined,
    StarOutlined,
    BarChartOutlined,
} from '@ant-design/icons';
import moment from 'moment';

// Types
import { NhanVien, DichVu, LichHen, DanhGia } from './types';

// Components
import NhanVienTab from './components/NhanVienTab';
import DichVuTab from './components/DichVuTab';
import LichHenTab from './components/LichHenTab';
import DanhGiaTab from './components/DanhGiaTab';
import ThongKeTab from './components/ThongKeTab';

// --- Init Data ---
const initNhanVien: NhanVien[] = [
    {
        id: 'nv1',
        tenNhanVien: 'Nguyễn Văn A',
        soKhachToiDa: 10,
        lichLamViec: [
            { thu: '2', thoiGianTruyenHang: '09:00 - 17:00' },
            { thu: '3', thoiGianTruyenHang: '09:00 - 17:00' },
            { thu: '4', thoiGianTruyenHang: '09:00 - 17:00' },
            { thu: '5', thoiGianTruyenHang: '09:00 - 17:00' },
            { thu: '6', thoiGianTruyenHang: '09:00 - 17:00' },
            { thu: '7', thoiGianTruyenHang: '09:00 - 17:00' },
            { thu: 'CN', thoiGianTruyenHang: '09:00 - 17:00' },
        ],
    },
    {
        id: 'nv2',
        tenNhanVien: 'Trần Thị B',
        soKhachToiDa: 8,
        lichLamViec: [{ thu: '6', thoiGianTruyenHang: '09:00 - 17:00' }],
    },
];

const initDichVu: DichVu[] = [
    { id: 'dv1', tenDichVu: 'Cắt tóc nam', gia: 50000, thoiGianThucHien: 30 },
    { id: 'dv2', tenDichVu: 'Gội đầu', gia: 30000, thoiGianThucHien: 20 },
    { id: 'dv3', tenDichVu: 'Sửa chữa điện tử', gia: 200000, thoiGianThucHien: 60 },
];

const currentDay = moment().format('YYYY-MM-DD');
const yesterday = moment().subtract(1, 'days').format('YYYY-MM-DD');

const initLichHen: LichHen[] = [
    {
        id: 'lh1',
        khachHang: 'Anh Hoàng',
        soDienThoai: '0912345678',
        nhanVienId: 'nv1',
        dichVuId: 'dv1',
        ngayHen: currentDay,
        gioHen: '10:00',
        trangThai: 'Xác nhận',
    },
    {
        id: 'lh2',
        khachHang: 'Chị Lan',
        soDienThoai: '0987654321',
        nhanVienId: 'nv2',
        dichVuId: 'dv2',
        ngayHen: yesterday,
        gioHen: '14:00',
        trangThai: 'Hoàn thành',
    },
    {
        id: 'lh3',
        khachHang: 'Bác Hùng',
        soDienThoai: '0901239876',
        nhanVienId: 'nv1',
        dichVuId: 'dv3',
        ngayHen: yesterday,
        gioHen: '09:00',
        trangThai: 'Hoàn thành',
    },
];

const initDanhGia: DanhGia[] = [
    {
        id: 'dg1',
        lichHenId: 'lh2',
        nhanVienId: 'nv2',
        khachHang: 'Chị Lan',
        sao: 5,
        noiDung: 'Nhân viên phục vụ rất nhiệt tình, gội đầu rất thoải mái!',
        thoiGian: moment().subtract(1, 'days').format('YYYY-MM-DD HH:mm'),
    },
];

// --- MAIN PORTAL ---
const QuanLyDatLich: React.FC = () => {
    const [nhanViens, setNhanViens] = useState<NhanVien[]>(initNhanVien);
    const [dichVus, setDichVus] = useState<DichVu[]>(initDichVu);
    const [lichHens, setLichHens] = useState<LichHen[]>(initLichHen);
    const [danhGias, setDanhGias] = useState<DanhGia[]>(initDanhGia);

    const handleAddDanhGia = (dg: DanhGia) => {
        setDanhGias([dg, ...danhGias]);
    };

    return (
        <Card title="Hệ thống Quản lý Đặt lịch Dịch vụ">
            <Tabs defaultActiveKey="3">
                <Tabs.TabPane
                    tab={
                        <span>
                            <CalendarOutlined /> Quản lý Lịch Hẹn
                        </span>
                    }
                    key="3"
                >
                    <LichHenTab
                        data={lichHens}
                        setData={setLichHens}
                        nhanViens={nhanViens}
                        dichVus={dichVus}
                        danhGias={danhGias}
                        onAddDanhGia={handleAddDanhGia}
                    />
                </Tabs.TabPane>
                <Tabs.TabPane
                    tab={
                        <span>
                            <BarChartOutlined /> Thống kê & Báo cáo
                        </span>
                    }
                    key="5"
                >
                    <ThongKeTab lichHens={lichHens} nhanViens={nhanViens} dichVus={dichVus} />
                </Tabs.TabPane>
                <Tabs.TabPane
                    tab={
                        <span>
                            <StarOutlined /> Đánh giá & Phản hồi
                        </span>
                    }
                    key="4"
                >
                    <DanhGiaTab data={danhGias} setData={setDanhGias} nhanViens={nhanViens} />
                </Tabs.TabPane>
                <Tabs.TabPane tab="Nhân Viên" key="1">
                    <NhanVienTab data={nhanViens} setData={setNhanViens} danhGias={danhGias} />
                </Tabs.TabPane>
                <Tabs.TabPane tab="Dịch Vụ" key="2">
                    <DichVuTab data={dichVus} setData={setDichVus} />
                </Tabs.TabPane>
            </Tabs>
        </Card>
    );
};

export default QuanLyDatLich;
