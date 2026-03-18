import moment from 'moment';

export interface LichDeLuu {
    thu: string;
    thoiGianTruyenHang: string; // e.g., "09:00 - 17:00"
}

export interface NhanVien {
    id: string;
    tenNhanVien: string;
    soKhachToiDa: number;
    lichLamViec: LichDeLuu[];
}

export interface DichVu {
    id: string;
    tenDichVu: string;
    gia: number;
    thoiGianThucHien: number; // in minutes
}

export type TrangThaiLichHen = 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';

export interface LichHen {
    id: string;
    khachHang: string;
    soDienThoai: string;
    nhanVienId: string;
    dichVuId: string;
    ngayHen: string; // YYYY-MM-DD
    gioHen: string; // HH:mm
    trangThai: TrangThaiLichHen;
}

export interface DanhGia {
    id: string;
    lichHenId: string;
    nhanVienId: string;
    khachHang: string;
    sao: number;
    noiDung: string;
    thoiGian: string;
    phanHoi?: string;
}

export const DAYS_OF_WEEK = [
    { value: '2', label: 'Thứ 2' },
    { value: '3', label: 'Thứ 3' },
    { value: '4', label: 'Thứ 4' },
    { value: '5', label: 'Thứ 5' },
    { value: '6', label: 'Thứ 6' },
    { value: '7', label: 'Thứ 7' },
    { value: 'CN', label: 'Chủ Nhật' },
];

export const TRANG_THAI_LIST: TrangThaiLichHen[] = ['Chờ duyệt', 'Xác nhận', 'Hoàn thành', 'Hủy'];
