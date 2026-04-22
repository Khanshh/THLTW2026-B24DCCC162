import React, { useState, useMemo, useCallback } from 'react';
import { Card, Col, Row, Pagination, Input, Tag, Avatar, Typography, Space, Tooltip } from 'antd';
import { SearchOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';
import { history } from 'umi';
import { mockPosts } from './mock';

const { Title, Paragraph, Text } = Typography;

const Blog: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<number>(1);
    const pageSize = 9;
    const [searchText, setSearchText] = useState<string>('');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    // Debounced search handler
    const handleSearch = useCallback(
        debounce((value: string) => {
            setSearchText(value.toLowerCase());
            setCurrentPage(1); // Reset to first page on search
        }, 300),
        []
    );

    const handleTagClick = (tag: string) => {
        setSelectedTag((prevTag) => (prevTag === tag ? null : tag));
        setCurrentPage(1); // Reset to first page on tag selection
    };

    // Filter posts
    const filteredPosts = useMemo(() => {
        return mockPosts.filter((post) => {
            const matchSearch =
                post.title.toLowerCase().includes(searchText) ||
                post.summary.toLowerCase().includes(searchText) ||
                post.author.toLowerCase().includes(searchText);
            const matchTag = selectedTag ? post.tags.includes(selectedTag) : true;
            return matchSearch && matchTag;
        });
    }, [searchText, selectedTag]);

    // Paginate posts
    const paginatedPosts = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return filteredPosts.slice(startIndex, startIndex + pageSize);
    }, [filteredPosts, currentPage, pageSize]);

    return (
        <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
                <Col>
                    <Title level={2} style={{ margin: 0 }}>
                        Blog Cá Nhân
                    </Title>
                </Col>
                <Col xs={24} sm={12} md={8}>
                    <Input
                        placeholder="Tìm kiếm bài viết, tác giả..."
                        prefix={<SearchOutlined />}
                        onChange={(e) => handleSearch(e.target.value)}
                        allowClear
                        size="large"
                    />
                </Col>
            </Row>

            {selectedTag && (
                <div style={{ marginBottom: 16 }}>
                    <Space>
                        <Text>Đang lọc theo thẻ:</Text>
                        <Tag color="cyan" closable onClose={() => { setSelectedTag(null); setCurrentPage(1); }}>
                            {selectedTag}
                        </Tag>
                    </Space>
                </div>
            )}

            <Row gutter={[24, 24]}>
                {paginatedPosts.map((post) => (
                    <Col xs={24} sm={12} md={8} lg={8} key={post.id}>
                        <Card
                            hoverable
                            onClick={() => history.push(`/blog/${post.id}`)}
                            cover={
                                <img
                                    alt={post.title}
                                    src={post.cover}
                                    style={{ height: 200, objectFit: 'cover' }}
                                />
                            }
                            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                            bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
                        >
                            <Card.Meta
                                avatar={<Avatar src={post.avatar} icon={<UserOutlined />} />}
                                title={
                                    <Tooltip title={post.title}>
                                        <div
                                            style={{
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                            }}
                                        >
                                            {post.title}
                                        </div>
                                    </Tooltip>
                                }
                                description={
                                    <Space
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            width: '100%',
                                        }}
                                    >
                                        <Text type="secondary" style={{ fontSize: 12 }}>
                                            <UserOutlined style={{ marginRight: 4 }} />
                                            {post.author}
                                        </Text>
                                        <Text type="secondary" style={{ fontSize: 12 }}>
                                            <CalendarOutlined style={{ marginRight: 4 }} />
                                            {post.date}
                                        </Text>
                                    </Space>
                                }
                            />

                            <Paragraph
                                style={{ marginTop: 16, flex: 1 }}
                                ellipsis={{ rows: 3, expandable: false }}
                            >
                                {post.summary}
                            </Paragraph>

                            <div style={{ marginTop: 'auto' }}>
                                {post.tags.map((tag) => (
                                    <Tag
                                        color={selectedTag === tag ? 'blue' : 'default'}
                                        key={tag}
                                        style={{ cursor: 'pointer', marginBottom: 8 }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleTagClick(tag);
                                        }}
                                    >
                                        {tag}
                                    </Tag>
                                ))}
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {filteredPosts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '50px 0' }}>
                    <Text type="secondary">Không tìm thấy bài viết nào phù hợp.</Text>
                </div>
            )}

            {filteredPosts.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
                    <Pagination
                        current={currentPage}
                        pageSize={pageSize}
                        total={filteredPosts.length}
                        onChange={(page) => setCurrentPage(page)}
                        showSizeChanger={false}
                    />
                </div>
            )}
        </div>
    );
};

export default Blog;
