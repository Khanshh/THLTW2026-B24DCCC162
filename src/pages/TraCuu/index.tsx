import React, { useState } from 'react';
import { Input, Button, Card, Row, Col, Typography, message } from 'antd';
import { useModel } from 'umi';

const { Title, Text } = Typography;

const TraCuuVanBangPage: React.FC = () => {
    const { data: vanBangData } = useModel('vanBang');
    const { data: quyetDinhData, incrementLuotTraCuu } = useModel('quyetDinh');
    const { data: soVanBangData } = useModel('soVanBang');
    const { data: truongThongTinData } = useModel('truongThongTin');

    const [searchParams, setSearchParams] = useState({ msv: '', soHieuVanBang: '', soVaoSo: '', hoTen: '', ngaySinh: '' });
    const [result, setResult] = useState<any[]>([]);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = () => {
        const providedParamsCount = Object.values(searchParams).filter(val => val.trim().length > 0).length;
        if (providedParamsCount < 2) {
            message.error('Vui lòng nhập ít nhất 2 tham số để thực hiện tra cứu!');
            return;
        }

        setHasSearched(true);
        const found = vanBangData.filter((vb: any) => {
            let match = true;
            if (searchParams.msv && !vb.msv.toLowerCase().includes(searchParams.msv.toLowerCase())) match = false;
            if (searchParams.soHieuVanBang && !vb.soHieuVanBang.toLowerCase().includes(searchParams.soHieuVanBang.toLowerCase())) match = false;
            if (searchParams.soVaoSo && vb.soVaoSo.toString() !== searchParams.soVaoSo.trim()) match = false;
            if (searchParams.hoTen && !vb.hoTen.toLowerCase().includes(searchParams.hoTen.toLowerCase())) match = false;
            if (searchParams.ngaySinh && vb.ngaySinh !== searchParams.ngaySinh.trim()) match = false;
            return match;
        });

        const detailedResult = found.map((vb: any) => {
            const qd = quyetDinhData.find((q: any) => q.id === vb.quyetDinhId);
            const sb = soVanBangData.find((s: any) => s.id === vb.soVanBangId);
            return { ...vb, qd, sb };
        });

        setResult(detailedResult);

        if (detailedResult.length > 0) {
            const uniqueQuyetDinhIds = Array.from(new Set(detailedResult.map(r => r.quyetDinhId).filter(Boolean)));
            if (incrementLuotTraCuu) {
                incrementLuotTraCuu(uniqueQuyetDinhIds);
            }
        }
    };

    return (
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '20px' }}>
            <Title level={2} style={{ textAlign: 'center' }}>Tra Cứu Thông Tin Văn Bằng</Title>

            <Card title="Nhập thông tin tra cứu (tối thiểu 2 trường)" style={{ marginBottom: 24 }}>
                <Row gutter={[16, 16]}>
                    <Col span={8}>
                        <Input placeholder="Mã sinh viên" value={searchParams.msv} onChange={(e) => setSearchParams({ ...searchParams, msv: e.target.value })} onPressEnter={handleSearch} />
                    </Col>
                    <Col span={8}>
                        <Input placeholder="Số hiệu văn bằng" value={searchParams.soHieuVanBang} onChange={(e) => setSearchParams({ ...searchParams, soHieuVanBang: e.target.value })} onPressEnter={handleSearch} />
                    </Col>
                    <Col span={8}>
                        <Input placeholder="Số vào sổ" value={searchParams.soVaoSo} onChange={(e) => setSearchParams({ ...searchParams, soVaoSo: e.target.value })} onPressEnter={handleSearch} />
                    </Col>
                    <Col span={10}>
                        <Input placeholder="Họ Tên Sinh Viên" value={searchParams.hoTen} onChange={(e) => setSearchParams({ ...searchParams, hoTen: e.target.value })} onPressEnter={handleSearch} />
                    </Col>
                    <Col span={10}>
                        <Input placeholder="Ngày sinh (YYYY-MM-DD)" value={searchParams.ngaySinh} onChange={(e) => setSearchParams({ ...searchParams, ngaySinh: e.target.value })} onPressEnter={handleSearch} />
                    </Col>
                    <Col span={4}>
                        <Button type="primary" onClick={handleSearch} style={{ width: '100%' }}>
                            Tra Cứu
                        </Button>
                    </Col>
                </Row>
            </Card>

            {hasSearched && (
                <Card title="Kết Quả Tra Cứu">
                    {result.length === 0 ? (
                        <div style={{ textAlign: 'center', color: '#999' }}>Không tìm thấy thông tin văn bằng phù hợp.</div>
                    ) : (
                        result.map((item, index) => (
                            <Card type="inner" key={index} style={{ marginBottom: 16 }}>
                                <Row gutter={[16, 16]}>
                                    <Col span={12}><Text strong>Họ và tên:</Text> {item.hoTen}</Col>
                                    <Col span={12}><Text strong>Mã sinh viên:</Text> {item.msv}</Col>
                                    <Col span={12}><Text strong>Ngày sinh:</Text> {item.ngaySinh}</Col>
                                    <Col span={12}><Text strong>Số hiệu văn bằng:</Text> {item.soHieuVanBang}</Col>
                                    <Col span={12}><Text strong>Số vào sổ cấp bằng:</Text> {item.soVaoSo}</Col>
                                    <Col span={12}><Text strong>Sổ tốt nghiệp năm:</Text> {item.sb?.nam}</Col>

                                    {truongThongTinData.map((truong: any) => (
                                        <Col span={12} key={'dyn_' + truong.id}>
                                            <Text strong>{truong.tenTruong}:</Text> {item[truong.id] !== undefined ? item[truong.id] : 'Không có'}
                                        </Col>
                                    ))}

                                    <Col span={24}>
                                        <Text strong>Quyết định tốt nghiệp:</Text> Số {item.qd?.soQuyetDinh}, ngày {item.qd?.ngayBanHanh} (Trích yếu: {item.qd?.trichYeu})
                                    </Col>
                                </Row>
                            </Card>
                        ))
                    )}
                </Card>
            )}
        </div>
    );
};
export default TraCuuVanBangPage;
