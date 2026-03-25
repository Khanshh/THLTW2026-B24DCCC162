import { useState, useEffect } from 'react';
import { message } from 'antd';

export interface VanBang {
    id: string;
    quyetDinhId: string;
    soVanBangId: string;
    soHieuVanBang: string;
    soVaoSo: number;
    msv: string;
    hoTen: string;
    ngaySinh: string;
    [key: string]: any;
}

export default () => {
    const [data, setData] = useState<VanBang[]>([]);

    useEffect(() => {
        const localData = localStorage.getItem('vanBang');
        if (localData) setData(JSON.parse(localData));
    }, []);

    const saveToLocal = (newData: VanBang[]) => {
        setData(newData);
        localStorage.setItem('vanBang', JSON.stringify(newData));
    };

    const addVanBang = (item: Omit<VanBang, 'id'>) => {
        if (data.find(d => d.soHieuVanBang === item.soHieuVanBang)) {
            message.error('Số hiệu văn bằng đã tồn tại!');
            return false;
        }
        const newData: VanBang[] = [...data, { id: Date.now().toString(), ...item } as VanBang];
        saveToLocal(newData);
        message.success('Thêm văn bằng thành công!');
        return true;
    };

    const updateVanBang = (id: string, updates: Partial<VanBang>) => {
        const newData = data.map(d => d.id === id ? { ...d, ...updates } : d);
        saveToLocal(newData);
        message.success('Cập nhật văn bằng thành công!');
        return true;
    };

    const deleteVanBang = (id: string) => {
        const newData = data.filter(d => d.id !== id);
        saveToLocal(newData);
        message.success('Xóa văn bằng thành công!');
    };

    return {
        data,
        addVanBang,
        updateVanBang,
        deleteVanBang,
    };
};
