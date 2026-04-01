declare module CauLacBo {
    export interface ThanhVien {
        id: string;
        hoTen: string;
        maSV: string;
        email: string;
        soDienThoai: string;
        ngayThamGia: string;
        vaiTro: string; // 'Thành viên' | 'Phó chủ nhiệm' | 'Thư ký' ...
    }

    export interface CLBRecord {
        id: string;
        anhDaiDien: string;
        tenCLB: string;
        ngayThanhLap: string;
        moTa: string; // HTML
        chuNhiem: string;
        hoatDong: boolean;
        thanhVien: ThanhVien[];
    }

    export interface LichSuThaoTac {
        id: string;
        donDangKyId: string;
        hanhDong: 'Approved' | 'Rejected' | 'Pending';
        nguoiThucHien: string;
        thoiGian: string;
        lyDo?: string;
        ghiChu?: string;
    }

    export interface DonDangKy {
        id: string;
        hoTen: string;
        email: string;
        soDienThoai: string;
        gioiTinh: 'Nam' | 'Nữ' | 'Khác';
        diaChi: string;
        soTruong: string;
        cauLacBoId: string;
        tenCLB?: string;
        lyDoDangKy: string;
        trangThai: 'Pending' | 'Approved' | 'Rejected';
        ghiChu: string; // lý do từ chối
        ngayDangKy: string;
        lichSu: LichSuThaoTac[];
    }
}
