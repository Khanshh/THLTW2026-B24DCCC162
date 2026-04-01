import { Card, Col, Row, Statistic } from 'antd';
import { useModel } from 'umi';
import { useEffect, useMemo } from 'react';
import Chart from 'react-apexcharts';

const BaoCaoThongKePage: React.FC = () => {
    const { danhSachCLB, getData: getDataCLB } = useModel('cauLacBo');
    const { danhSachDon, getData: getDataDon } = useModel('donDangKy');

    useEffect(() => {
        getDataCLB();
        getDataDon();
    }, []);

    const stats = useMemo(() => {
        const totalCLB = danhSachCLB.length;
        const totalDon = danhSachDon.length;
        const pending = danhSachDon.filter((d: CauLacBo.DonDangKy) => d.trangThai === 'Pending').length;
        const approved = danhSachDon.filter((d: CauLacBo.DonDangKy) => d.trangThai === 'Approved').length;
        const rejected = danhSachDon.filter((d: CauLacBo.DonDangKy) => d.trangThai === 'Rejected').length;
        return { totalCLB, totalDon, pending, approved, rejected };
    }, [danhSachCLB, danhSachDon]);

    const chartData = useMemo(() => {
        const categories = danhSachCLB.map((c: CauLacBo.CLBRecord) => c.tenCLB);
        const pendingData = danhSachCLB.map(
            (c: CauLacBo.CLBRecord) => danhSachDon.filter((d: CauLacBo.DonDangKy) => d.cauLacBoId === c.id && d.trangThai === 'Pending').length
        );
        const approvedData = danhSachCLB.map(
            (c: CauLacBo.CLBRecord) => danhSachDon.filter((d: CauLacBo.DonDangKy) => d.cauLacBoId === c.id && d.trangThai === 'Approved').length
        );
        const rejectedData = danhSachCLB.map(
            (c: CauLacBo.CLBRecord) => danhSachDon.filter((d: CauLacBo.DonDangKy) => d.cauLacBoId === c.id && d.trangThai === 'Rejected').length
        );
        return { categories, pendingData, approvedData, rejectedData };
    }, [danhSachCLB, danhSachDon]);

    const chartOptions: any = {
        chart: { type: 'bar', height: 400, toolbar: { show: true } },
        plotOptions: { bar: { horizontal: false, columnWidth: '55%', borderRadius: 2 } },
        dataLabels: { enabled: true },
        stroke: { show: true, width: 2, colors: ['transparent'] },
        xaxis: {
            categories: chartData.categories,
            labels: { rotate: -30, rotateAlways: false },
        },
        yaxis: {
            title: { text: 'Số đơn đăng ký' },
            forceNiceScale: true,
            min: 0,
        },
        fill: { opacity: 1 },
        tooltip: { y: { formatter: (val: number) => `${val} đơn` } },
        colors: ['#faad14', '#52c41a', '#ff4d4f'],
        legend: { position: 'top', horizontalAlign: 'center' },
        title: { text: 'Số đơn đăng ký theo từng CLB', align: 'center' },
    };

    const chartSeries = [
        { name: 'Pending', data: chartData.pendingData },
        { name: 'Approved', data: chartData.approvedData },
        { name: 'Rejected', data: chartData.rejectedData },
    ];

    return (
        <div>
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} md={8} lg={4}>
                    <Card size='small'>
                        <Statistic title='Số CLB' value={stats.totalCLB} />
                    </Card>
                </Col>
                <Col xs={12} md={8} lg={5}>
                    <Card size='small'>
                        <Statistic title='Tổng đơn đăng ký' value={stats.totalDon} />
                    </Card>
                </Col>
                <Col xs={12} md={8} lg={5}>
                    <Card size='small'>
                        <Statistic title='Pending' value={stats.pending} valueStyle={{ color: '#faad14' }} />
                    </Card>
                </Col>
                <Col xs={12} md={8} lg={5}>
                    <Card size='small'>
                        <Statistic title='Approved' value={stats.approved} valueStyle={{ color: '#52c41a' }} />
                    </Card>
                </Col>
                <Col xs={12} md={8} lg={5}>
                    <Card size='small'>
                        <Statistic title='Rejected' value={stats.rejected} valueStyle={{ color: '#ff4d4f' }} />
                    </Card>
                </Col>
            </Row>

            <Card>
                <Chart options={chartOptions} series={chartSeries} type='bar' height={400} />
            </Card>
        </div>
    );
};

export default BaoCaoThongKePage;
