import React, { useEffect, useState } from 'react';
import { useParams, history } from 'umi';
import { Card, Typography, Tag, Space, Button, Avatar, Divider, Row, Col } from 'antd';
import { ArrowLeftOutlined, UserOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import { mockPosts, BlogPost } from './mock';

const { Title, Paragraph, Text } = Typography;

const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [views, setViews] = useState<number>(0);
    const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);

    useEffect(() => {
        const currentPost = mockPosts.find((p) => p.id === id);
        if (currentPost) {
            setPost(currentPost);
            // Giả lập tăng lượt xem (tăng state và tăng trong mock memory để lần sau vào vẫn thấy tăng)
            const newViews = currentPost.views + 1;
            setViews(newViews);
            currentPost.views = newViews;

            // Tìm bài viết liên quan (cùng tag, số lượng 3 bài)
            const related = mockPosts
                .filter((p) => p.id !== currentPost.id && p.tags.some((tag) => currentPost.tags.includes(tag)))
                .slice(0, 3);
            setRelatedPosts(related);
        } else {
            setPost(null);
        }
    }, [id]);

    if (!post) {
        return (
            <div style={{ padding: '24px', textAlign: 'center' }}>
                <Title level={3}>Bài viết không tồn tại</Title>
                <Button icon={<ArrowLeftOutlined />} onClick={() => history.push('/blog')}>
                    Quay lại danh sách
                </Button>
            </div>
        );
    }

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
            <div style={{ maxWidth: '800px', width: '100%' }}>
                <Button
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={() => history.push('/blog')}
                    style={{ marginBottom: 16, paddingLeft: 0 }}
                >
                    Quay lại danh sách
                </Button>

                <Card bordered={false} style={{ borderRadius: 8, overflow: 'hidden' }}>
                    {post.cover && (
                        <img
                            src={post.cover}
                            alt={post.title}
                            style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }}
                        />
                    )}

                    <div style={{ padding: '24px 0 0' }}>
                        <Title level={2} style={{ marginBottom: 16 }}>{post.title}</Title>

                        <Space split={<Divider type="vertical" />} style={{ marginBottom: 24, flexWrap: 'wrap' }}>
                            <Space>
                                <Avatar src={post.avatar} icon={<UserOutlined />} />
                                <Text type="secondary">{post.author}</Text>
                            </Space>
                            <Space>
                                <CalendarOutlined style={{ color: '#8c8c8c' }} />
                                <Text type="secondary">{post.date}</Text>
                            </Space>
                            <Space>
                                <EyeOutlined style={{ color: '#8c8c8c' }} />
                                <Text type="secondary">{views} lượt xem</Text>
                            </Space>
                        </Space>

                        <div style={{ marginBottom: 24 }}>
                            {post.tags.map((tag) => (
                                <Tag color="blue" key={tag}>{tag}</Tag>
                            ))}
                        </div>

                        <Divider />

                        {/* Nội dung bài viết */}
                        <Typography style={{ fontSize: '16px', lineHeight: '1.8' }}>
                            <ReactMarkdown>{post.content}</ReactMarkdown>
                        </Typography>
                    </div>
                </Card>

                {/* Bài viết liên quan */}
                {relatedPosts.length > 0 && (
                    <div style={{ marginTop: 32 }}>
                        <Title level={3}>Bài viết liên quan</Title>
                        <Row gutter={[16, 16]}>
                            {relatedPosts.map((related) => (
                                <Col xs={24} sm={8} key={related.id}>
                                    <Card
                                        hoverable
                                        size="small"
                                        cover={<img alt={related.title} src={related.cover} style={{ height: 120, objectFit: 'cover' }} />}
                                        onClick={() => history.push(`/blog/${related.id}`)}
                                    >
                                        <Card.Meta title={related.title} description={<Text type="secondary">{related.date}</Text>} />
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BlogDetail;
