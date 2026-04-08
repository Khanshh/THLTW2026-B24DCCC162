import { Card, Row, Col, Typography, Statistic, Table } from 'antd';
import { LineChartOutlined, DollarOutlined, EnvironmentOutlined, UnorderedListOutlined } from '@ant-design/icons';
import ReactApexChart from 'react-apexcharts';

const { Title } = Typography;

const ThongKeAdmin = () => {
    // Biểu đồ lượt lịch trình theo tháng
    const itinerariesChartOptions: any = {
        chart: { type: 'bar' },
        xaxis: { categories: ['Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12'] },
        colors: ['#7bafd4']
    };
    const itinerariesChartSeries = [{ name: 'Số lượt tạo', data: [12, 19, 25, 45, 60, 80, 110, 95, 65, 40, 30, 50] }];

    // Biểu đồ số tiền theo hạng mục
    const categoryChartOptions: any = {
        chart: { type: 'pie' },
        labels: ['Ăn uống', 'Lưu trú', 'Di chuyển', 'Khác'],
        colors: ['#8cb4d5', '#a3c9a8', '#c4a8d0', '#d1ccc0']
    };
    const categoryChartSeries = [35000000, 48000000, 22000000, 5000000];

    // Bảng địa điểm phổ biến
    const popularLocations = [
        { key: '1', name: 'Đà Nẵng', tours: 150, rating: 4.8 },
        { key: '2', name: 'Phú Quốc', tours: 120, rating: 4.9 },
        { key: '3', name: 'Nha Trang', tours: 95, rating: 4.5 },
        { key: '4', name: 'Sapa', tours: 80, rating: 4.6 },
        { key: '5', name: 'Vịnh Hạ Long', tours: 75, rating: 4.7 },
    ];

    const columns = [
        { title: 'Địa điểm', dataIndex: 'name', key: 'name' },
        { title: 'Số lượt chọn', dataIndex: 'tours', key: 'tours' },
        { title: 'Đánh giá', dataIndex: 'rating', key: 'rating' },
    ];

    return (
        <div style={{ padding: '24px' }}>
            <Title level={2}>Bảng điều khiển Thống kê</Title>

            {/* Các thẻ tổng quan */}
            <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic title="Tổng lịch trình đã tạo" value={631} prefix={<UnorderedListOutlined style={{ color: '#1890ff' }} />} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic title="Tổng dòng tiền" value={110000000} suffix="VNĐ" prefix={<DollarOutlined style={{ color: '#52c41a' }} />} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic title="Điểm đến mới mẻ" value={42} prefix={<EnvironmentOutlined style={{ color: '#eb2f96' }} />} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic title="Hệ số tăng trưởng" value={12.5} suffix="%" prefix={<LineChartOutlined style={{ color: '#faad14' }} />} />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={12}>
                    <Card title="Số lượt lịch trình được tạo theo tháng">
                        <ReactApexChart options={itinerariesChartOptions} series={itinerariesChartSeries} type="bar" height={300} />
                    </Card>
                </Col>
                <Col xs={24} lg={12}>
                    <Card title="Chi phí dòng tiền theo phân bổ hạng mục">
                        <ReactApexChart options={categoryChartOptions} series={categoryChartSeries} type="pie" height={300} />
                    </Card>
                </Col>
            </Row>

            <Row style={{ marginTop: '24px' }}>
                <Col span={24}>
                    <Card title="Top 5 địa điểm được yêu thích nhất">
                        <Table dataSource={popularLocations} columns={columns} pagination={false} />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ThongKeAdmin;
