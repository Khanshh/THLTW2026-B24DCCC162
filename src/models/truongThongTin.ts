import { useState, useEffect } from 'react';
import { message } from 'antd';

export interface TruongThongTin {
    id: string;
    tenTruong: string;
    kieuDuLieu: 'String' | 'Number' | 'Date';
}

export default () => {
    const [data, setData] = useState<TruongThongTin[]>([]);

    useEffect(() => {
        const localData = localStorage.getItem('truongThongTin');
        if (localData) setData(JSON.parse(localData));
    }, []);

    const saveToLocal = (newData: TruongThongTin[]) => {
        setData(newData);
        localStorage.setItem('truongThongTin', JSON.stringify(newData));
    };

    const addTruong = (item: Omit<TruongThongTin, 'id'>) => {
        if (data.find(d => d.tenTruong.toLowerCase() === item.tenTruong.toLowerCase())) {
            message.error('Tên trường học đã tồn tại!');
            return false;
        }
        const newData = [...data, { id: Date.now().toString(), ...item }];
        saveToLocal(newData);
        message.success('Thêm trường thông tin thành công!');
        return true;
    };

    const updateTruong = (id: string, updates: Partial<TruongThongTin>) => {
        const newData = data.map(d => d.id === id ? { ...d, ...updates } : d);
        saveToLocal(newData);
        message.success('Cập nhật trường thông tin thành công!');
        return true;
    };

    const deleteTruong = (id: string) => {
        const newData = data.filter(d => d.id !== id);
        saveToLocal(newData);
        message.success('Xóa trường thông tin thành công!');
    };

    return {
        data,
        addTruong,
        updateTruong,
        deleteTruong,
    };
};
