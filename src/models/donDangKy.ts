import { useState } from 'react';
import moment from 'moment';

const STORAGE_KEY = 'donDangKy';

// Dữ liệu mẫu ban đầu
const initialData: CauLacBo.DonDangKy[] = [
    {
        id: 'dk1',
        hoTen: 'Nguyễn Thị Hoa',
        email: 'hoa.nt@ptit.edu.vn',
        soDienThoai: '0901111222',
        gioiTinh: 'Nữ',
        diaChi: 'Hà Đông, Hà Nội',
        soTruong: 'Lập trình Python, Machine Learning',
        cauLacBoId: '1',
        tenCLB: 'CLB Lập Trình',
        lyDoDangKy: 'Muốn nâng cao kỹ năng lập trình và tham gia các cuộc thi hackathon.',
        trangThai: 'Pending',
        ghiChu: '',
        ngayDangKy: '2026-03-20',
        lichSu: [],
    },
    {
        id: 'dk2',
        hoTen: 'Trần Minh Tuấn',
        email: 'tuan.tm@ptit.edu.vn',
        soDienThoai: '0912222333',
        gioiTinh: 'Nam',
        diaChi: 'Cầu Giấy, Hà Nội',
        soTruong: 'Guitar, Piano, Sáng tác',
        cauLacBoId: '2',
        tenCLB: 'CLB Âm Nhạc',
        lyDoDangKy: 'Đam mê âm nhạc từ nhỏ, muốn giao lưu với các bạn cùng sở thích.',
        trangThai: 'Approved',
        ghiChu: '',
        ngayDangKy: '2026-03-15',
        lichSu: [
            {
                id: 'ls1',
                donDangKyId: 'dk2',
                hanhDong: 'Approved',
                nguoiThucHien: 'Admin',
                thoiGian: '2026-03-16T10:30:00',
                lyDo: '',
                ghiChu: 'Đủ điều kiện tham gia',
            },
        ],
    },
    {
        id: 'dk3',
        hoTen: 'Lê Thị Mai',
        email: 'mai.lt@ptit.edu.vn',
        soDienThoai: '0923333444',
        gioiTinh: 'Nữ',
        diaChi: 'Thanh Xuân, Hà Nội',
        soTruong: 'Bóng chuyền, Điền kinh',
        cauLacBoId: '3',
        tenCLB: 'CLB Thể Thao',
        lyDoDangKy: 'Muốn rèn luyện sức khỏe và tham gia các giải đấu.',
        trangThai: 'Rejected',
        ghiChu: 'CLB hiện đang ngừng hoạt động',
        ngayDangKy: '2026-03-10',
        lichSu: [
            {
                id: 'ls2',
                donDangKyId: 'dk3',
                hanhDong: 'Rejected',
                nguoiThucHien: 'Admin',
                thoiGian: '2026-03-11T14:00:00',
                lyDo: 'CLB hiện đang ngừng hoạt động',
            },
        ],
    },
    {
        id: 'dk4',
        hoTen: 'Phạm Quốc Bảo',
        email: 'bao.pq@ptit.edu.vn',
        soDienThoai: '0934444555',
        gioiTinh: 'Nam',
        diaChi: 'Đống Đa, Hà Nội',
        soTruong: 'Vẽ tranh, Thiết kế đồ họa',
        cauLacBoId: '4',
        tenCLB: 'CLB Mỹ Thuật',
        lyDoDangKy: 'Đam mê thiết kế, muốn học thêm kỹ năng từ các bạn trong CLB.',
        trangThai: 'Pending',
        ghiChu: '',
        ngayDangKy: '2026-03-25',
        lichSu: [],
    },
    {
        id: 'dk5',
        hoTen: 'Đỗ Văn Khoa',
        email: 'khoa.dv@ptit.edu.vn',
        soDienThoai: '0945555666',
        gioiTinh: 'Nam',
        diaChi: 'Ba Đình, Hà Nội',
        soTruong: 'IELTS 7.5, Debate',
        cauLacBoId: '5',
        tenCLB: 'CLB Tiếng Anh',
        lyDoDangKy: 'Muốn cải thiện kỹ năng Speaking và tham gia các cuộc thi hùng biện.',
        trangThai: 'Pending',
        ghiChu: '',
        ngayDangKy: '2026-03-28',
        lichSu: [],
    },
    {
        id: 'dk6',
        hoTen: 'Vũ Thị Ngọc',
        email: 'ngoc.vt@ptit.edu.vn',
        soDienThoai: '0956666777',
        gioiTinh: 'Nữ',
        diaChi: 'Long Biên, Hà Nội',
        soTruong: 'Web Development, React',
        cauLacBoId: '1',
        tenCLB: 'CLB Lập Trình',
        lyDoDangKy: 'Muốn tham gia dự án thực tế và học hỏi kinh nghiệm.',
        trangThai: 'Pending',
        ghiChu: '',
        ngayDangKy: '2026-03-30',
        lichSu: [],
    },
];

const getInitialData = (): CauLacBo.DonDangKy[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
};

export default () => {
    const [danhSachDon, setDanhSachDon] = useState<CauLacBo.DonDangKy[]>(getInitialData());
    const [recordDon, setRecordDon] = useState<CauLacBo.DonDangKy>();
    const [isEditDon, setIsEditDon] = useState<boolean>(false);
    const [visibleFormDon, setVisibleFormDon] = useState<boolean>(false);
    const [visibleChiTiet, setVisibleChiTiet] = useState<boolean>(false);
    const [visibleLichSu, setVisibleLichSu] = useState<boolean>(false);
    const [visibleTuChoi, setVisibleTuChoi] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);

    const saveToStorage = (data: CauLacBo.DonDangKy[]) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setDanhSachDon(data);
    };

    const getData = () => {
        const dataLocal: CauLacBo.DonDangKy[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        setDanhSachDon(dataLocal);
    };

    const themDon = (don: CauLacBo.DonDangKy) => {
        const newDon: CauLacBo.DonDangKy = {
            ...don,
            id: Date.now().toString(),
            trangThai: 'Pending',
            ghiChu: '',
            ngayDangKy: moment().format('YYYY-MM-DD'),
            lichSu: [],
        };
        const newData = [newDon, ...danhSachDon];
        saveToStorage(newData);
    };

    const chinhSuaDon = (don: CauLacBo.DonDangKy) => {
        const newData = danhSachDon.map((item) =>
            item.id === don.id ? { ...don, lichSu: item.lichSu } : item,
        );
        saveToStorage(newData);
    };

    const xoaDon = (id: string) => {
        const newData = danhSachDon.filter((item) => item.id !== id);
        saveToStorage(newData);
    };

    // Duyệt 1 đơn
    const duyetDon = (id: string) => {
        const now = moment().format('YYYY-MM-DDTHH:mm:ss');
        const newData = danhSachDon.map((item) => {
            if (item.id === id) {
                const lichSuMoi: CauLacBo.LichSuThaoTac = {
                    id: Date.now().toString(),
                    donDangKyId: id,
                    hanhDong: 'Approved',
                    nguoiThucHien: 'Admin',
                    thoiGian: now,
                };
                return {
                    ...item,
                    trangThai: 'Approved' as const,
                    lichSu: [...item.lichSu, lichSuMoi],
                };
            }
            return item;
        });
        saveToStorage(newData);
    };

    // Từ chối 1 đơn
    const tuChoiDon = (id: string, lyDo: string) => {
        const now = moment().format('YYYY-MM-DDTHH:mm:ss');
        const newData = danhSachDon.map((item) => {
            if (item.id === id) {
                const lichSuMoi: CauLacBo.LichSuThaoTac = {
                    id: Date.now().toString(),
                    donDangKyId: id,
                    hanhDong: 'Rejected',
                    nguoiThucHien: 'Admin',
                    thoiGian: now,
                    lyDo,
                };
                return {
                    ...item,
                    trangThai: 'Rejected' as const,
                    ghiChu: lyDo,
                    lichSu: [...item.lichSu, lichSuMoi],
                };
            }
            return item;
        });
        saveToStorage(newData);
    };

    // Duyệt nhiều đơn
    const duyetNhieu = (ids: string[]) => {
        const now = moment().format('YYYY-MM-DDTHH:mm:ss');
        const newData = danhSachDon.map((item) => {
            if (ids.includes(item.id)) {
                const lichSuMoi: CauLacBo.LichSuThaoTac = {
                    id: (Date.now() + Math.random()).toString(),
                    donDangKyId: item.id,
                    hanhDong: 'Approved',
                    nguoiThucHien: 'Admin',
                    thoiGian: now,
                    ghiChu: 'Duyệt hàng loạt',
                };
                return {
                    ...item,
                    trangThai: 'Approved' as const,
                    lichSu: [...item.lichSu, lichSuMoi],
                };
            }
            return item;
        });
        saveToStorage(newData);
        setSelectedRowKeys([]);
    };

    // Từ chối nhiều đơn
    const tuChoiNhieu = (ids: string[], lyDo: string) => {
        const now = moment().format('YYYY-MM-DDTHH:mm:ss');
        const newData = danhSachDon.map((item) => {
            if (ids.includes(item.id)) {
                const lichSuMoi: CauLacBo.LichSuThaoTac = {
                    id: (Date.now() + Math.random()).toString(),
                    donDangKyId: item.id,
                    hanhDong: 'Rejected',
                    nguoiThucHien: 'Admin',
                    thoiGian: now,
                    lyDo,
                    ghiChu: 'Từ chối hàng loạt',
                };
                return {
                    ...item,
                    trangThai: 'Rejected' as const,
                    ghiChu: lyDo,
                    lichSu: [...item.lichSu, lichSuMoi],
                };
            }
            return item;
        });
        saveToStorage(newData);
        setSelectedRowKeys([]);
    };

    // Chuyển CLB cho 1 hoặc nhiều thành viên
    const chuyenCLB = (ids: string[], newCauLacBoId: string, newTenCLB: string) => {
        const now = moment().format('YYYY-MM-DDTHH:mm:ss');
        const newData = danhSachDon.map((item) => {
            if (ids.includes(item.id)) {
                const lichSuMoi: CauLacBo.LichSuThaoTac = {
                    id: (Date.now() + Math.random()).toString(),
                    donDangKyId: item.id,
                    hanhDong: 'Approved',
                    nguoiThucHien: 'Admin',
                    thoiGian: now,
                    ghiChu: `Chuyển từ ${item.tenCLB} sang ${newTenCLB}`,
                };
                return {
                    ...item,
                    cauLacBoId: newCauLacBoId,
                    tenCLB: newTenCLB,
                    lichSu: [...item.lichSu, lichSuMoi],
                };
            }
            return item;
        });
        saveToStorage(newData);
        setSelectedRowKeys([]);
    };

    return {
        danhSachDon,
        setDanhSachDon,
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
        visibleTuChoi,
        setVisibleTuChoi,
        selectedRowKeys,
        setSelectedRowKeys,
        getData,
        themDon,
        chinhSuaDon,
        xoaDon,
        duyetDon,
        tuChoiDon,
        duyetNhieu,
        tuChoiNhieu,
        chuyenCLB,
    };
};
