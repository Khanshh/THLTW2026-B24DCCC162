import React, { useMemo } from 'react';
import { Card, Statistic, Row, Col, Table, Typography } from 'antd';
import { CalendarOutlined, DollarOutlined, UserOutlined } from '@ant-design/icons';
import { LichHen, NhanVien, DichVu } from './types';

const { Text } = Typography;

const ThongKeTab = ({
    lichHens,
    nhanViens,
    dichVus,
}: {
    lichHens: LichHen[];
    nhanViens: NhanVien[];
    dichVus: DichVu[];
}) => {
    // Doanh thu theo ngày
    const dailyData = useMemo(() => {
        const groups = lichHens
            .filter(lh => lh.trangThai === 'Hoàn thành')
            .reduce((acc: any, lh) => {
                const dv = dichVus.find(d => d.id === lh.dichVuId);
                acc[lh.ngayHen] = (acc[lh.ngayHen] || 0) + (dv?.gia || 0);
                return acc;
            }, {});
        return Object.keys(groups).sort().map(date => ({
            date,
            revenue: groups[date],
            count: lichHens.filter(lh => lh.ngayHen === date).length
        }));
    }, [lichHens, dichVus]);

    // Danh sách tổng hợp nhân viên
    const staffSummary = useMemo(() => {
        return nhanViens.map(nv => {
            const staffLich = lichHens.filter(lh => lh.nhanVienId === nv.id && lh.trangThai === 'Hoàn thành');
            const revenue = staffLich.reduce((sum, lh) => {
                const dv = dichVus.find(d => d.id === lh.dichVuId);
                return sum + (dv?.gia || 0);
            }, 0);
            return {
                id: nv.id,
                name: nv.tenNhanVien,
                count: staffLich.length,
                revenue
            };
        });
    }, [lichHens, nhanViens, dichVus]);

    // Danh sách tổng hợp dịch vụ
    const serviceSummary = useMemo(() => {
        return dichVus.map(dv => {
            const serviceLich = lichHens.filter(lh => lh.dichVuId === dv.id && lh.trangThai === 'Hoàn thành');
            return {
                id: dv.id,
                name: dv.tenDichVu,
                count: serviceLich.length,
                revenue: serviceLich.length * dv.gia
            };
        });
    }, [lichHens, dichVus]);

    const totalRevenue = staffSummary.reduce((sum, item) => sum + item.revenue, 0);

    return (
        <div>
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Tổng doanh thu (Hoàn thành)"
                            value={totalRevenue}
                            precision={0}
                            suffix="đ"
                            prefix={<DollarOutlined />}
                            valueStyle={{ color: '#cf1322' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Tổng số lịch hẹn"
                            value={lichHens.length}
                            prefix={<CalendarOutlined />}
                            valueStyle={{ color: '#3f8600' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="Số nhân viên"
                            value={nhanViens.length}
                            prefix={<UserOutlined />}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                <Col span={12}>
                    <Card title="Doanh thu theo Nhân viên">
                        <Table
                            dataSource={staffSummary}
                            rowKey="id"
                            pagination={false}
                            size="small"
                            columns={[
                                { title: 'Nhân viên', dataIndex: 'name' },
                                { title: 'Số lịch', dataIndex: 'count', align: 'center' },
                                {
                                    title: 'Doanh thu',
                                    dataIndex: 'revenue',
                                    render: val => <Text strong>{val.toLocaleString()}đ</Text>
                                },
                            ]}
                        />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="Doanh thu theo Dịch vụ">
                        <Table
                            dataSource={serviceSummary}
                            rowKey="id"
                            pagination={false}
                            size="small"
                            columns={[
                                { title: 'Dịch vụ', dataIndex: 'name' },
                                { title: 'Số lượt', dataIndex: 'count', align: 'center' },
                                {
                                    title: 'Doanh thu',
                                    dataIndex: 'revenue',
                                    render: val => <Text strong>{val.toLocaleString()}đ</Text>
                                },
                            ]}
                        />
                    </Card>
                </Col>
                <Col span={24}>
                    <Card title="Thống kê theo Ngày">
                        <Table
                            dataSource={dailyData}
                            rowKey="date"
                            size="small"
                            columns={[
                                { title: 'Ngày', dataIndex: 'date' },
                                { title: 'Số lịch hẹn', dataIndex: 'count', align: 'center' },
                                {
                                    title: 'Doanh thu ngày',
                                    dataIndex: 'revenue',
                                    render: val => <Text type="danger">{val.toLocaleString()}đ</Text>
                                },
                            ]}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ThongKeTab;
