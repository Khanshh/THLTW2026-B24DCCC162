import React from 'react';
import { Card, Col, Row, Statistic } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';
import { PageContainer } from '@ant-design/pro-layout';
import { CheckCircleOutlined, ClockCircleOutlined, ProfileOutlined } from '@ant-design/icons';

const Dashboard: React.FC = () => {
    const { tasks } = useModel('tasktracker');

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === 'Hoàn thành').length;

    const now = moment();
    const overdueTasks = tasks.filter(
        (t) => t.status !== 'Hoàn thành' && moment(t.deadline).isBefore(now)
    ).length;

    return (
        <PageContainer title="Dashboard Thống Kê">
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                    <Card bordered={false}>
                        <Statistic
                            title="Tổng số công việc"
                            value={totalTasks}
                            prefix={<ProfileOutlined style={{ color: '#1890ff' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card bordered={false}>
                        <Statistic
                            title="Công việc hoàn thành"
                            value={completedTasks}
                            prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card bordered={false}>
                        <Statistic
                            title="Công việc quá hạn"
                            value={overdueTasks}
                            prefix={<ClockCircleOutlined style={{ color: '#f5222d' }} />}
                            valueStyle={{ color: overdueTasks > 0 ? '#cf1322' : '#3f8600' }}
                        />
                    </Card>
                </Col>
            </Row>
        </PageContainer>
    );
};

export default Dashboard;
