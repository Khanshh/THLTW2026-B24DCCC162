import { useState } from 'react';

const STORAGE_KEY = 'cauLacBo';

// Dữ liệu mẫu ban đầu
const initialData: CauLacBo.CLBRecord[] = [
    {
        id: '1',
        anhDaiDien: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop',
        tenCLB: 'CLB Lập Trình',
        ngayThanhLap: '2020-09-01',
        moTa: '<p>Câu lạc bộ dành cho những bạn yêu thích <strong>lập trình</strong> và công nghệ thông tin. Tổ chức các buổi workshop, hackathon và chia sẻ kiến thức.</p>',
        chuNhiem: 'Nguyễn Văn An',
        hoatDong: true,
        thanhVien: [
            { id: 'tv1', hoTen: 'Nguyễn Văn An', maSV: 'B21DCCN001', email: 'an.nv@ptit.edu.vn', soDienThoai: '0901234567', ngayThamGia: '2020-09-01', vaiTro: 'Chủ nhiệm' },
            { id: 'tv2', hoTen: 'Trần Thị Bình', maSV: 'B21DCCN002', email: 'binh.tt@ptit.edu.vn', soDienThoai: '0912345678', ngayThamGia: '2020-09-15', vaiTro: 'Phó chủ nhiệm' },
            { id: 'tv3', hoTen: 'Lê Hoàng Cường', maSV: 'B22DCCN010', email: 'cuong.lh@ptit.edu.vn', soDienThoai: '0923456789', ngayThamGia: '2021-10-01', vaiTro: 'Thành viên' },
            { id: 'tv4', hoTen: 'Phạm Minh Đức', maSV: 'B22DCCN015', email: 'duc.pm@ptit.edu.vn', soDienThoai: '0934567890', ngayThamGia: '2022-03-01', vaiTro: 'Thành viên' },
        ],
    },
    {
        id: '2',
        anhDaiDien: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
        tenCLB: 'CLB Âm Nhạc',
        ngayThanhLap: '2019-03-15',
        moTa: '<p>Câu lạc bộ <em>Âm Nhạc</em> - nơi hội tụ những tâm hồn yêu nhạc. Biểu diễn, sáng tác và giao lưu âm nhạc.</p>',
        chuNhiem: 'Phạm Thị Duyên',
        hoatDong: true,
        thanhVien: [
            { id: 'tv5', hoTen: 'Phạm Thị Duyên', maSV: 'B20DCCN020', email: 'duyen.pt@ptit.edu.vn', soDienThoai: '0945678901', ngayThamGia: '2019-03-15', vaiTro: 'Chủ nhiệm' },
            { id: 'tv6', hoTen: 'Hoàng Văn Em', maSV: 'B21DCCN025', email: 'em.hv@ptit.edu.vn', soDienThoai: '0956789012', ngayThamGia: '2020-09-01', vaiTro: 'Thành viên' },
        ],
    },
    {
        id: '3',
        anhDaiDien: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&h=200&fit=crop',
        tenCLB: 'CLB Thể Thao',
        ngayThanhLap: '2018-01-10',
        moTa: '<p>Câu lạc bộ Thể Thao với các môn: <strong>Bóng đá</strong>, <strong>Bóng rổ</strong>, <strong>Cầu lông</strong>. Rèn luyện sức khỏe, tinh thần đồng đội.</p>',
        chuNhiem: 'Vũ Đình Phú',
        hoatDong: false,
        thanhVien: [
            { id: 'tv7', hoTen: 'Vũ Đình Phú', maSV: 'B20DCCN030', email: 'phu.vd@ptit.edu.vn', soDienThoai: '0967890123', ngayThamGia: '2018-01-10', vaiTro: 'Chủ nhiệm' },
            { id: 'tv8', hoTen: 'Đặng Quốc Giang', maSV: 'B21DCCN035', email: 'giang.dq@ptit.edu.vn', soDienThoai: '0978901234', ngayThamGia: '2019-09-01', vaiTro: 'Phó chủ nhiệm' },
            { id: 'tv9', hoTen: 'Ngô Thị Hương', maSV: 'B22DCCN040', email: 'huong.nt@ptit.edu.vn', soDienThoai: '0989012345', ngayThamGia: '2021-03-01', vaiTro: 'Thành viên' },
        ],
    },
    {
        id: '4',
        anhDaiDien: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=200&h=200&fit=crop',
        tenCLB: 'CLB Mỹ Thuật',
        ngayThanhLap: '2021-06-20',
        moTa: '<p>Câu lạc bộ Mỹ Thuật - Khám phá thế giới <strong>sáng tạo</strong> qua hội họa, thiết kế và nghệ thuật thị giác.</p>',
        chuNhiem: 'Bùi Thanh Ích',
        hoatDong: true,
        thanhVien: [
            { id: 'tv10', hoTen: 'Bùi Thanh Ích', maSV: 'B21DCCN045', email: 'ich.bt@ptit.edu.vn', soDienThoai: '0990123456', ngayThamGia: '2021-06-20', vaiTro: 'Chủ nhiệm' },
        ],
    },
    {
        id: '5',
        anhDaiDien: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=200&h=200&fit=crop',
        tenCLB: 'CLB Tiếng Anh',
        ngayThanhLap: '2017-11-05',
        moTa: '<p>Nâng cao kỹ năng <strong>tiếng Anh</strong> giao tiếp và học thuật. Tổ chức các buổi English Club, debate và presentation.</p>',
        chuNhiem: 'Trịnh Khánh Ly',
        hoatDong: true,
        thanhVien: [
            { id: 'tv11', hoTen: 'Trịnh Khánh Ly', maSV: 'B20DCCN050', email: 'ly.tk@ptit.edu.vn', soDienThoai: '0901122334', ngayThamGia: '2017-11-05', vaiTro: 'Chủ nhiệm' },
            { id: 'tv12', hoTen: 'Mai Ngọc Minh', maSV: 'B21DCCN055', email: 'minh.mn@ptit.edu.vn', soDienThoai: '0912233445', ngayThamGia: '2019-09-01', vaiTro: 'Phó chủ nhiệm' },
            { id: 'tv13', hoTen: 'Cao Đình Nam', maSV: 'B22DCCN060', email: 'nam.cd@ptit.edu.vn', soDienThoai: '0923344556', ngayThamGia: '2021-09-01', vaiTro: 'Thư ký' },
            { id: 'tv14', hoTen: 'Đinh Phương Oanh', maSV: 'B22DCCN065', email: 'oanh.dp@ptit.edu.vn', soDienThoai: '0934455667', ngayThamGia: '2022-03-01', vaiTro: 'Thành viên' },
            { id: 'tv15', hoTen: 'Lý Quang Phát', maSV: 'B23DCCN070', email: 'phat.lq@ptit.edu.vn', soDienThoai: '0945566778', ngayThamGia: '2023-09-01', vaiTro: 'Thành viên' },
            { id: 'tv16', hoTen: 'Hồ Thị Quỳnh', maSV: 'B23DCCN075', email: 'quynh.ht@ptit.edu.vn', soDienThoai: '0956677889', ngayThamGia: '2023-09-15', vaiTro: 'Thành viên' },
        ],
    },
];

const getInitialData = (): CauLacBo.CLBRecord[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
};

export default () => {
    const [danhSachCLB, setDanhSachCLB] = useState<CauLacBo.CLBRecord[]>(getInitialData());
    const [record, setRecord] = useState<CauLacBo.CLBRecord>();
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [visibleForm, setVisibleForm] = useState<boolean>(false);
    const [visibleThanhVien, setVisibleThanhVien] = useState<boolean>(false);

    const saveToStorage = (data: CauLacBo.CLBRecord[]) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setDanhSachCLB(data);
    };

    const getData = () => {
        const dataLocal: CauLacBo.CLBRecord[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        setDanhSachCLB(dataLocal);
    };

    const themMoiCLB = (clb: CauLacBo.CLBRecord) => {
        const newData = [{ ...clb, id: Date.now().toString(), thanhVien: [] }, ...danhSachCLB];
        saveToStorage(newData);
    };

    const chinhSuaCLB = (clb: CauLacBo.CLBRecord) => {
        const newData = danhSachCLB.map((item) => (item.id === clb.id ? { ...clb, thanhVien: item.thanhVien } : item));
        saveToStorage(newData);
    };

    const xoaCLB = (id: string) => {
        const newData = danhSachCLB.filter((item) => item.id !== id);
        saveToStorage(newData);
    };

    // Thành viên
    const themThanhVien = (clbId: string, tv: CauLacBo.ThanhVien) => {
        const newData = danhSachCLB.map((clb) => {
            if (clb.id === clbId) {
                return { ...clb, thanhVien: [...clb.thanhVien, { ...tv, id: Date.now().toString() }] };
            }
            return clb;
        });
        saveToStorage(newData);
    };

    const xoaThanhVien = (clbId: string, tvId: string) => {
        const newData = danhSachCLB.map((clb) => {
            if (clb.id === clbId) {
                return { ...clb, thanhVien: clb.thanhVien.filter((tv) => tv.id !== tvId) };
            }
            return clb;
        });
        saveToStorage(newData);
    };

    const chinhSuaThanhVien = (clbId: string, tv: CauLacBo.ThanhVien) => {
        const newData = danhSachCLB.map((clb) => {
            if (clb.id === clbId) {
                return { ...clb, thanhVien: clb.thanhVien.map((item) => (item.id === tv.id ? tv : item)) };
            }
            return clb;
        });
        saveToStorage(newData);
    };

    return {
        danhSachCLB,
        setDanhSachCLB,
        record,
        setRecord,
        isEdit,
        setIsEdit,
        visibleForm,
        setVisibleForm,
        visibleThanhVien,
        setVisibleThanhVien,
        getData,
        themMoiCLB,
        chinhSuaCLB,
        xoaCLB,
        themThanhVien,
        xoaThanhVien,
        chinhSuaThanhVien,
    };
};
