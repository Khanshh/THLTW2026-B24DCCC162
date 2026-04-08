import { useState } from 'react';
import { Card, Row, Col, Typography, Select, Button, List, Popconfirm, Statistic, Divider, InputNumber, Input, Form, Alert, Tag } from 'antd';
import { DeleteOutlined, PlusOutlined, DollarOutlined, PieChartOutlined, WarningOutlined } from '@ant-design/icons';
import ReactApexChart from 'react-apexcharts';

const { Title, Text } = Typography;
const { Option } = Select;

export interface ExpenseItem {
    id: string;
    name: string;
    category: string;
    amount: number;
}

const CATEGORIES = [
    { value: 'food', label: 'Ăn uống', color: 'orange' },
    { value: 'transport', label: 'Di chuyển', color: 'blue' },
    { value: 'accommodation', label: 'Lưu trú', color: 'purple' },
    { value: 'other', label: 'Khác', color: 'default' },
];

const QuanLyNganSach = () => {
    const [budgetLimit, setBudgetLimit] = useState<number>(10000000); // 10 mil
    const [expenses, setExpenses] = useState<ExpenseItem[]>([
        { id: '1', name: 'Vé máy bay khứ hồi', category: 'transport', amount: 3500000 },
        { id: '2', name: 'Khách sạn 3 đêm', category: 'accommodation', amount: 2400000 },
        { id: '3', name: 'Ăn hải sản', category: 'food', amount: 1200000 },
    ]);

    const [form] = Form.useForm();

    const handleAddExpense = (values: any) => {
        setExpenses([
            ...expenses,
            {
                id: Math.random().toString(),
                name: values.name,
                category: values.category,
                amount: values.amount,
            }
        ]);
        form.resetFields();
    };

    const handleDeleteExpense = (id: string) => {
        setExpenses(expenses.filter(e => e.id !== id));
    };

    const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const isOverBudget = totalSpent > budgetLimit;
    const remainingBudget = budgetLimit - totalSpent;

    // Xử lý dữ liệu cho Chart
    const categoriesData = CATEGORIES.map(cat => {
        const totalCat = expenses.filter(e => e.category === cat.value).reduce((acc, curr) => acc + curr.amount, 0);
        return {
            label: cat.label,
            value: totalCat
        };
    }).filter(c => c.value > 0);

    const chartOptions: any = {
        chart: {
            type: 'donut',
        },
        labels: categoriesData.map(c => c.label),
        legend: {
            position: 'bottom'
        },
        tooltip: {
            y: {
                formatter: (val: number) => `${val.toLocaleString()} VNĐ`
            }
        },
        colors: ['#8cb4d5', '#a3c9a8', '#c4a8d0', '#d1ccc0']
    };
    const chartSeries = categoriesData.map(c => c.value);

    // Hiển thị phần trăm đã chi tiêu
    const spentPercent = (totalSpent / budgetLimit) * 100;
    const progressColor = isOverBudget ? '#ff4d4f' : (spentPercent > 80 ? '#faad14' : '#52c41a');

    return (
        <div style={{ padding: '24px' }}>
            <Title level={2}>Quản lý ngân sách</Title>

            {/* Cảnh báo */}
            {isOverBudget && (
                <Alert
                    message="Cảnh báo Vượt Ngân Sách!"
                    description={`Bạn đã chi tiêu vượt quá ngân sách dự kiến ${Math.abs(remainingBudget).toLocaleString()} VNĐ.`}
                    type="error"
                    showIcon
                    icon={<WarningOutlined />}
                    style={{ marginBottom: '24px' }}
                />
            )}
            {!isOverBudget && spentPercent > 80 && (
                <Alert
                    message="Chú ý Ngân Sách!"
                    description="Bạn đã sử dụng hơn 80% ngân sách dự kiến."
                    type="warning"
                    showIcon
                    style={{ marginBottom: '24px' }}
                />
            )}

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <Card title="Danh sách chi tiêu" style={{ marginBottom: '24px' }}>
                        <Form
                            form={form}
                            layout="inline"
                            onFinish={handleAddExpense}
                            style={{ marginBottom: '24px' }}
                        >
                            <Form.Item name="name" rules={[{ required: true, message: 'Nhập tên!' }]}>
                                <Input placeholder="Tên khoản chi..." />
                            </Form.Item>
                            <Form.Item name="category" rules={[{ required: true, message: 'Chọn KH!' }]} initialValue="food">
                                <Select style={{ width: 120 }}>
                                    {CATEGORIES.map(c => (
                                        <Option key={c.value} value={c.value}>{c.label}</Option>
                                    ))}
                                </Select>
                            </Form.Item>
                            <Form.Item name="amount" rules={[{ required: true, message: 'Nhập số tiền!' }]}>
                                <InputNumber
                                    placeholder="Số tiền..."
                                    style={{ width: 150 }}
                                    min={0}
                                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    // @ts-ignore
                                    parser={value => value!.replace(/\$\s?|(,*)/g, '')}
                                />
                            </Form.Item>
                            <Form.Item>
                                <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>Thêm</Button>
                            </Form.Item>
                        </Form>

                        <List
                            dataSource={expenses}
                            renderItem={item => {
                                const catObj = CATEGORIES.find(c => c.value === item.category);
                                return (
                                    <List.Item
                                        actions={[
                                            <Popconfirm
                                                title="Bạn có chắc muốn xóa?"
                                                onConfirm={() => handleDeleteExpense(item.id)}
                                            >
                                                <Button type="text" danger icon={<DeleteOutlined />} />
                                            </Popconfirm>
                                        ]}
                                    >
                                        <List.Item.Meta
                                            title={<Text strong>{item.name}</Text>}
                                            description={
                                                <Tag color={catObj?.color || 'default'} style={{ marginTop: '4px' }}>
                                                    {catObj?.label || 'Khác'}
                                                </Tag>
                                            }
                                        />
                                        <div>
                                            <Text strong style={{ color: '#ff4d4f' }}>
                                                - {item.amount.toLocaleString()} VNĐ
                                            </Text>
                                        </div>
                                    </List.Item>
                                );
                            }}
                        />
                    </Card>
                </Col>

                <Col xs={24} lg={8}>
                    <Card title="Ngân sách dự kiến" style={{ marginBottom: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                            <Text strong style={{ marginRight: '16px' }}>Tổng ngân sách:</Text>
                            <InputNumber
                                value={budgetLimit}
                                onChange={(val) => setBudgetLimit(Number(val) || 0)}
                                style={{ width: '100%' }}
                                formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                // @ts-ignore
                                parser={value => Number(value!.replace(/\$\s?|(,*)/g, ''))}
                                addonAfter="VNĐ"
                            />
                        </div>

                        <Row gutter={[0, 16]}>
                            <Col span={24}>
                                <Statistic
                                    title="Đã chi tiêu"
                                    value={totalSpent}
                                    suffix="VNĐ"
                                    valueStyle={{ color: progressColor }}
                                    prefix={<DollarOutlined />}
                                />
                            </Col>
                            <Divider style={{ margin: '12px 0' }} />
                            <Col span={24}>
                                <Statistic
                                    title="Ngân sách còn lại"
                                    value={remainingBudget}
                                    suffix="VNĐ"
                                    valueStyle={{ color: isOverBudget ? '#ff4d4f' : '#52c41a' }}
                                />
                            </Col>
                        </Row>

                        <div style={{ marginTop: '24px' }}>
                            <Title level={5}>
                                <PieChartOutlined /> Phân bổ chi tiêu
                            </Title>
                            {chartSeries.length > 0 ? (
                                <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}>
                                    <ReactApexChart
                                        options={chartOptions}
                                        series={chartSeries}
                                        type="donut"
                                        height={250}
                                    />
                                </div>
                            ) : (
                                <Text type="secondary">Chưa có dữ liệu chi tiêu</Text>
                            )}
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default QuanLyNganSach;
