import { useState, useEffect } from 'react';
import { message } from 'antd';

export interface QuyetDinh {
    id: string;
    soQuyetDinh: string;
    ngayBanHanh: string;
    trichYeu: string;
    soVanBangId: string;
    luotTraCuu: number;
}

export default () => {
    const [data, setData] = useState<QuyetDinh[]>([]);

    useEffect(() => {
        const localData = localStorage.getItem('quyetDinh');
        if (localData) setData(JSON.parse(localData));
    }, []);

    const saveToLocal = (newData: QuyetDinh[]) => {
        setData(newData);
        localStorage.setItem('quyetDinh', JSON.stringify(newData));
    };

    const addQuyetDinh = (item: Omit<QuyetDinh, 'id' | 'luotTraCuu'>) => {
        const newData = [...data, { id: Date.now().toString(), luotTraCuu: 0, ...item }];
        saveToLocal(newData);
        message.success('Thêm quyết định thành công!');
        return true;
    };

    const updateQuyetDinh = (id: string, updates: Partial<QuyetDinh>) => {
        const newData = data.map(d => d.id === id ? { ...d, ...updates } : d);
        saveToLocal(newData);
        message.success('Cập nhật quyết định thành công!');
        return true;
    };

    const deleteQuyetDinh = (id: string) => {
        const newData = data.filter(d => d.id !== id);
        saveToLocal(newData);
        message.success('Xóa quyết định thành công!');
    };

    const incrementLuotTraCuu = (ids: string[]) => {
        let newData = [...data];
        let changed = false;
        ids.forEach(id => {
            const idx = newData.findIndex(d => d.id === id);
            if (idx !== -1) {
                newData[idx] = { ...newData[idx], luotTraCuu: (newData[idx].luotTraCuu || 0) + 1 };
                changed = true;
            }
        });
        if (changed) {
            saveToLocal(newData);
        }
    };

    return {
        data,
        addQuyetDinh,
        updateQuyetDinh,
        deleteQuyetDinh,
        incrementLuotTraCuu,
    };
};
