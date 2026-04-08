import { useState } from 'react';
import { Card, Row, Col, Typography, Select, Space, Tag, Rate } from 'antd';
import { EnvironmentOutlined, DollarOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

// MOCK DATA
const mockDestinations = [
    {
        id: 1,
        title: 'Vịnh Hạ Long',
        location: 'Quảng Ninh, Việt Nam',
        type: 'beach',
        price: 1500000,
        rating: 4.8,
        image: 'https://picsum.photos/seed/halong/600/400',
    },
    {
        id: 2,
        title: 'Sapa',
        location: 'Lào Cai, Việt Nam',
        type: 'mountain',
        price: 1200000,
        rating: 4.5,
        image: 'https://picsum.photos/seed/sapa/600/400',
    },
    {
        id: 3,
        title: 'Hội An',
        location: 'Quảng Nam, Việt Nam',
        type: 'city',
        price: 800000,
        rating: 4.7,
        image: 'https://picsum.photos/seed/hoian/600/400',
    },
    {
        id: 4,
        title: 'Phú Quốc',
        location: 'Kiên Giang, Việt Nam',
        type: 'beach',
        price: 2500000,
        rating: 4.9,
        image: 'https://picsum.photos/seed/phuquoc/600/400',
    },
    {
        id: 5,
        title: 'Đà Lạt',
        location: 'Lâm Đồng, Việt Nam',
        type: 'mountain',
        price: 1000000,
        rating: 4.6,
        image: 'https://picsum.photos/seed/dalat/600/400',
    },
    {
        id: 6,
        title: 'Đà Nẵng',
        location: 'Đà Nẵng, Việt Nam',
        type: 'city',
        price: 1800000,
        rating: 4.7,
        image: 'https://picsum.photos/seed/danang/600/400',
    },
];

const KhamPhaDiemDen = () => {
    const [filterType, setFilterType] = useState<string>('all');
    const [sortOption, setSortOption] = useState<string>('default');

    let filteredData = mockDestinations.filter((item) => {
        if (filterType === 'all') return true;
        return item.type === filterType;
    });

    if (sortOption === 'price_asc') {
        filteredData.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price_desc') {
        filteredData.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating_desc') {
        filteredData.sort((a, b) => b.rating - a.rating);
    }

    return (
        <div style={{ padding: '24px' }}>
            <Title level={2}>Khám phá điểm đến</Title>

            {/* Filters and Sort */}
            <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
                <Col xs={24} sm={12} md={8}>
                    <Text strong>Loại hình: </Text>
                    <Select
                        defaultValue="all"
                        style={{ width: '100%' }}
                        onChange={setFilterType}
                    >
                        <Option value="all">Tất cả</Option>
                        <Option value="beach">Biển</Option>
                        <Option value="mountain">Núi</Option>
                        <Option value="city">Thành phố</Option>
                    </Select>
                </Col>
                <Col xs={24} sm={12} md={8}>
                    <Text strong>Sắp xếp theo: </Text>
                    <Select
                        defaultValue="default"
                        style={{ width: '100%' }}
                        onChange={setSortOption}
                    >
                        <Option value="default">Mặc định</Option>
                        <Option value="price_asc">Giá: Thấp đến Cao</Option>
                        <Option value="price_desc">Giá: Cao đến Thấp</Option>
                        <Option value="rating_desc">Đánh giá cao nhất</Option>
                    </Select>
                </Col>
            </Row>

            {/* Destination Cards */}
            <Row gutter={[24, 24]}>
                {filteredData.map((item) => (
                    <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
                        <Card
                            hoverable
                            cover={
                                <img
                                    alt={item.title}
                                    src={item.image}
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                            }
                            style={{ borderRadius: '12px', overflow: 'hidden' }}
                            bodyStyle={{ padding: '16px' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Title level={4} style={{ margin: 0 }}>{item.title}</Title>
                            </div>

                            <Space style={{ marginTop: '8px', color: '#666' }}>
                                <EnvironmentOutlined />
                                <Text type="secondary">{item.location}</Text>
                            </Space>

                            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Space>
                                    <DollarOutlined style={{ color: '#1890ff' }} />
                                    <Text strong style={{ color: '#1890ff' }}>{item.price.toLocaleString()} VNĐ</Text>
                                </Space>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <Rate disabled defaultValue={item.rating} allowHalf style={{ fontSize: '14px' }} />
                                    <Text strong>{item.rating}</Text>
                                </div>
                            </div>

                            <div style={{ marginTop: '16px' }}>
                                <Tag color={
                                    item.type === 'beach' ? 'blue' :
                                        item.type === 'mountain' ? 'green' : 'orange'
                                }>
                                    {item.type === 'beach' ? 'Biển' : item.type === 'mountain' ? 'Núi' : 'Thành phố'}
                                </Tag>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default KhamPhaDiemDen;
