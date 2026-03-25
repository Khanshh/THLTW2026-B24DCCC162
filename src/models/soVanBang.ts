import { useState, useEffect } from 'react';
import { message } from 'antd';

export interface SoVanBang {
    id: string;
    nam: number;
    soVaoSoHienTai: number;
}

export default () => {
    const [data, setData] = useState<SoVanBang[]>([]);

    useEffect(() => {
        const localData = localStorage.getItem('soVanBang');
        if (localData) setData(JSON.parse(localData));
    }, []);

    const saveToLocal = (newData: SoVanBang[]) => {
        setData(newData);
        localStorage.setItem('soVanBang', JSON.stringify(newData));
    };

    const addSoVanBang = (item: Omit<SoVanBang, 'id' | 'soVaoSoHienTai'>) => {
        if (data.find(d => d.nam === item.nam)) {
            message.error('Năm này đã có sổ văn bằng!');
            return false;
        }
        const newData = [...data, { id: Date.now().toString(), soVaoSoHienTai: 1, ...item }];
        saveToLocal(newData);
        message.success('Thêm sổ văn bằng thành công!');
        return true;
    };

    const updateSoVanBang = (id: string, updates: Partial<SoVanBang>) => {
        const newData = data.map(d => d.id === id ? { ...d, ...updates } : d);
        saveToLocal(newData);
    };

    const deleteSoVanBang = (id: string) => {
        const newData = data.filter(d => d.id !== id);
        saveToLocal(newData);
        message.success('Xóa sổ văn bằng thành công!');
    };

    const incrementSoVaoSo = (id: string) => {
        let currentSo = 1;
        const newData = data.map(d => {
            if (d.id === id) {
                currentSo = d.soVaoSoHienTai;
                return { ...d, soVaoSoHienTai: d.soVaoSoHienTai + 1 };
            }
            return d;
        });
        saveToLocal(newData);
        return currentSo;
    };

    return {
        data,
        addSoVanBang,
        updateSoVanBang,
        deleteSoVanBang,
        incrementSoVaoSo
    };
};
