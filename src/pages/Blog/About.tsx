import React from 'react';
import { Card, Avatar, Typography, Space, Tag, Divider, Button } from 'antd';
import { GithubOutlined, LinkedinOutlined, FacebookOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const About: React.FC = () => {
    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
            <div style={{ maxWidth: '800px', width: '100%' }}>
                <Card bordered={false} style={{ borderRadius: 8, padding: '24px', textAlign: 'center' }}>
                    <Avatar
                        size={120}
                        src="https://avatars.githubusercontent.com/u/abc?v=4"
                        style={{ marginBottom: 16 }}
                    />
                    <Title level={2} style={{ marginBottom: 0 }}>Nguyễn Văn A</Title>
                    <Text type="secondary" style={{ fontSize: 16 }}>Software Engineer / Tech Blogger</Text>

                    <Divider />

                    <Title level={4}>Tiểu sử</Title>
                    <Paragraph style={{ fontSize: 16, lineHeight: 1.8, textAlign: 'justify' }}>
                        Xin chào! Mình là Nguyễn Văn A, một lập trình viên đặc biệt đam mê với việc chia sẻ kiến thức công nghệ.
                        Trang blog này được sinh ra nhằm mục đích lưu lại những vấn đề mình gặp phải, chia sẻ những bài học về
                        Frontend (ReactJS, TypeScript), Backend (NodeJS) cũng như những thủ thuật khác liên quan tới việc thiết kế kiến trúc phần mềm. Mong rằng những bài viết ở đây sẽ đem lại giá trị cho bạn!
                    </Paragraph>

                    <Divider />

                    <Title level={4} style={{ marginBottom: 16 }}>Kỹ năng</Title>
                    <Space wrap style={{ justifyContent: 'center' }}>
                        {['ReactJS', 'JavaScript / TypeScript', 'NodeJS / Express', 'Ant Design / UmiJS', 'MongoDB', 'Docker', 'Git'].map((skill) => (
                            <Tag color="geekblue" key={skill} style={{ fontSize: 14, padding: '4px 12px' }}>
                                {skill}
                            </Tag>
                        ))}
                    </Space>

                    <Divider />

                    <Title level={4} style={{ marginBottom: 16 }}>Theo dõi & Liên hệ</Title>
                    <Space size="large">
                        <Button type="primary" shape="circle" icon={<GithubOutlined />} size="large" href="https://github.com" target="_blank" />
                        <Button type="primary" style={{ backgroundColor: '#0077b5', borderColor: '#0077b5' }} shape="circle" icon={<LinkedinOutlined />} size="large" href="https://linkedin.com" target="_blank" />
                        <Button type="primary" style={{ backgroundColor: '#1877F2', borderColor: '#1877F2' }} shape="circle" icon={<FacebookOutlined />} size="large" href="https://facebook.com" target="_blank" />
                        <Button type="primary" danger shape="circle" icon={<MailOutlined />} size="large" href="mailto:example@gmail.com" />
                    </Space>
                </Card>
            </div>
        </div>
    );
};

export default About;
