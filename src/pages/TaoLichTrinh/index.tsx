import { useState } from 'react';
import { Card, Row, Col, Typography, Select, Button, List, Popconfirm, Statistic, Divider } from 'antd';
import { DeleteOutlined, UpOutlined, DownOutlined, PlusOutlined, ClockCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

// MOCK DATA
const mockDestinations = [
    { id: 1, title: 'Vịnh Hạ Long', location: 'Quảng Ninh', price: 1500000 },
    { id: 2, title: 'Sapa', location: 'Lào Cai', price: 1200000 },
    { id: 3, title: 'Hội An', location: 'Quảng Nam', price: 800000 },
    { id: 4, title: 'Phú Quốc', location: 'Kiên Giang', price: 2500000 },
    { id: 5, title: 'Đà Lạt', location: 'Lâm Đồng', price: 1000000 },
    { id: 6, title: 'Đà Nẵng', location: 'Đà Nẵng', price: 1800000 },
    { id: 7, title: 'Tràng An', location: 'Ninh Bình', price: 500000 },
];

export interface ItineraryItem {
    id: string; // unique ID for the item in the list
    destinationId: number;
}

export interface DayPlan {
    day: number;
    items: ItineraryItem[];
}

const TaoLichTrinh = () => {
    const [itinerary, setItinerary] = useState<DayPlan[]>([
        { day: 1, items: [] }
    ]);
    const [selectedDestId, setSelectedDestId] = useState<number | null>(null);
    const [selectedDay, setSelectedDay] = useState<number>(1);

    // Thêm ngày mới
    const handleAddDay = () => {
        const newDay = itinerary.length + 1;
        setItinerary([...itinerary, { day: newDay, items: [] }]);
        setSelectedDay(newDay);
    };

    // Thêm điểm đến vào ngày
    const handleAddDestination = () => {
        if (!selectedDestId) return;

        setItinerary(itinerary.map(plan => {
            if (plan.day === selectedDay) {
                return {
                    ...plan,
                    items: [...plan.items, { id: Math.random().toString(), destinationId: selectedDestId }]
                };
            }
            return plan;
        }));
        setSelectedDestId(null);
    };

    // Xóa điểm đến
    const handleRemoveDestination = (dayPlanDay: number, itemId: string) => {
        setItinerary(itinerary.map(plan => {
            if (plan.day === dayPlanDay) {
                return {
                    ...plan,
                    items: plan.items.filter(item => item.id !== itemId)
                };
            }
            return plan;
        }));
    };

    // Di chuyển lên
    const handleMoveUp = (dayPlanDay: number, index: number) => {
        if (index === 0) return;
        setItinerary(itinerary.map(plan => {
            if (plan.day === dayPlanDay) {
                const newItems = [...plan.items];
                const temp = newItems[index - 1];
                newItems[index - 1] = newItems[index];
                newItems[index] = temp;
                return { ...plan, items: newItems };
            }
            return plan;
        }));
    };

    // Di chuyển xuống
    const handleMoveDown = (dayPlanDay: number, index: number) => {
        setItinerary(itinerary.map(plan => {
            if (plan.day === dayPlanDay) {
                if (index === plan.items.length - 1) return plan;
                const newItems = [...plan.items];
                const temp = newItems[index + 1];
                newItems[index + 1] = newItems[index];
                newItems[index] = temp;
                return { ...plan, items: newItems };
            }
            return plan;
        }));
    };

    // Hàm tính toán giả lập thời gian di chuyển (Mỗi lần đổi điểm đến mất 2 giờ trung bình)
    // Thực tế sẽ dùng ma trận khoảng cách
    const calculateDayTravelTime = (itemCount: number) => {
        if (itemCount <= 1) return 0;
        return (itemCount - 1) * 2; // Giả sử mỗi khoảng cách mất 2h
    };

    // Tính tổng budget và thời gian
    let totalBudget = 0;
    let totalTravelTime = 0;
    let totalDestinations = 0;

    itinerary.forEach(plan => {
        totalDestinations += plan.items.length;
        totalTravelTime += calculateDayTravelTime(plan.items.length);
        plan.items.forEach(item => {
            const destInfo = mockDestinations.find(d => d.id === item.destinationId);
            if (destInfo) {
                totalBudget += destInfo.price;
            }
        });
    });

    return (
        <div style={{ padding: '24px' }}>
            <Title level={2}>Tạo lịch trình du lịch</Title>

            <Row gutter={[24, 24]}>
                {/* Cột trái: Form cấu hình & Danh sách ngày */}
                <Col xs={24} md={16}>
                    <Card style={{ marginBottom: '24px' }} title="Thêm điểm đến">
                        <Row gutter={[16, 16]} align="middle">
                            <Col xs={24} sm={8}>
                                <Select
                                    style={{ width: '100%' }}
                                    placeholder="Chọn điểm đến..."
                                    value={selectedDestId}
                                    onChange={setSelectedDestId}
                                >
                                    {mockDestinations.map(d => (
                                        <Option key={d.id} value={d.id}>{d.title} ({d.location})</Option>
                                    ))}
                                </Select>
                            </Col>
                            <Col xs={24} sm={8}>
                                <Select
                                    style={{ width: '100%' }}
                                    value={selectedDay}
                                    onChange={setSelectedDay}
                                >
                                    {itinerary.map(plan => (
                                        <Option key={plan.day} value={plan.day}>Ngày {plan.day}</Option>
                                    ))}
                                </Select>
                            </Col>
                            <Col xs={24} sm={8}>
                                <Button
                                    type="primary"
                                    icon={<PlusOutlined />}
                                    onClick={handleAddDestination}
                                    disabled={!selectedDestId}
                                    style={{ width: '100%' }}
                                >
                                    Thêm vào lịch trình
                                </Button>
                            </Col>
                        </Row>
                    </Card>

                    {/* List các ngày */}
                    {itinerary.map((plan) => (
                        <Card
                            key={plan.day}
                            title={`Ngày ${plan.day}`}
                            style={{ marginBottom: '16px' }}
                            extra={
                                <Text type="secondary">
                                    <ClockCircleOutlined style={{ marginRight: '4px' }} />
                                    {calculateDayTravelTime(plan.items.length)} giờ di chuyển
                                </Text>
                            }
                        >
                            <List
                                itemLayout="horizontal"
                                dataSource={plan.items}
                                renderItem={(item, index) => {
                                    const dest = mockDestinations.find(d => d.id === item.destinationId);
                                    if (!dest) return <></>;

                                    return (
                                        <List.Item
                                            actions={[
                                                <Button
                                                    type="text"
                                                    icon={<UpOutlined />}
                                                    disabled={index === 0}
                                                    onClick={() => handleMoveUp(plan.day, index)}
                                                />,
                                                <Button
                                                    type="text"
                                                    icon={<DownOutlined />}
                                                    disabled={index === plan.items.length - 1}
                                                    onClick={() => handleMoveDown(plan.day, index)}
                                                />,
                                                <Popconfirm
                                                    title="Xóa điểm đến này?"
                                                    onConfirm={() => handleRemoveDestination(plan.day, item.id)}
                                                >
                                                    <Button type="text" danger icon={<DeleteOutlined />} />
                                                </Popconfirm>
                                            ]}
                                        >
                                            <List.Item.Meta
                                                title={<Text strong>{dest.title}</Text>}
                                                description={dest.location}
                                            />
                                            <div>
                                                {dest.price.toLocaleString()} VNĐ
                                            </div>
                                        </List.Item>
                                    );
                                }}
                                locale={{ emptyText: 'Chưa có điểm đến nào trong ngày này' }}
                            />
                        </Card>
                    ))}
                    <Button type="dashed" block onClick={handleAddDay} icon={<PlusOutlined />}>
                        Thêm ngày mới
                    </Button>
                </Col>

                {/* Cột phải: Thống kê */}
                <Col xs={24} md={8}>
                    <Card title="Tổng quan chuyến đi" style={{ position: 'sticky', top: '24px' }}>
                        <Row gutter={[0, 16]}>
                            <Col span={24}>
                                <Statistic title="Tổng ngân sách (dự kiến)" value={totalBudget} suffix="VNĐ" />
                            </Col>
                            <Divider style={{ margin: '12px 0' }} />
                            <Col span={24}>
                                <Statistic title="Thời gian di chuyển (ước tính)" value={totalTravelTime} suffix="giờ" />
                            </Col>
                            <Divider style={{ margin: '12px 0' }} />
                            <Col span={24}>
                                <Statistic title="Số lượng điểm đến" value={totalDestinations} />
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default TaoLichTrinh;
