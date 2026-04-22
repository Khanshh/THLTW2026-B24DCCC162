export interface BlogPost {
    id: string;
    avatar: string;
    title: string;
    slug: string;
    summary: string;
    date: string;
    author: string;
    tags: string[];
    cover?: string;
    content: string;
    views: number;
    status: 'draft' | 'published';
}

// Bổ sung mockTags để dùng chung
export const mockTagsData = [
    { id: '1', name: 'ReactJS', count: 15 },
    { id: '2', name: 'NodeJS', count: 12 },
    { id: '3', name: 'Frontend', count: 10 },
    { id: '4', name: 'Backend', count: 10 },
    { id: '5', name: 'Programming', count: 30 },
];

export const mockPosts: BlogPost[] = Array.from({ length: 30 }).map((_, index) => ({
    id: `post-${index + 1}`,
    avatar: `https://i.pravatar.cc/150?u=${index}`,
    title: `Bài viết mẫu số ${index + 1}: Hướng dẫn học ${index % 2 === 0 ? 'ReactJS' : 'NodeJS'} cơ bản đến nâng cao`,
    slug: `bai-viet-mau-so-${index + 1}`,
    summary: `Đây là đoạn tóm tắt cho bài viết số ${index + 1}. Nội dung sẽ cung cấp cái nhìn tổng quan về các kiến thức cốt lõi và cách áp dụng thực tế.`,
    date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0],
    author: index % 3 === 0 ? 'Nguyễn Văn A' : index % 3 === 1 ? 'Trần Thị B' : 'Lê Văn C',
    tags: [
        index % 2 === 0 ? 'React' : 'Node',
        index % 3 === 0 ? 'Frontend' : 'Backend',
        'Programming'
    ],
    cover: `https://picsum.photos/seed/${index}/400/200`,
    content: `
## Giới thiệu

Đây là nội dung chi tiết của bài viết hướng dẫn lập trình ${index % 2 === 0 ? 'ReactJS' : 'NodeJS'} dành cho người mới hoặc cả những lập trình viên đã có kinh nghiệm.

### Các phần chính:
- Kiến thức cơ bản về môi trường phát triển
- Cách xây dựng kiến trúc chuẩn chỉnh
- Các mẹo tối ưu hiệu suất và dọn dẹp mã
- Cách sử dụng các thư viện hữu ích

**Bạn có biết?** Markdown *giúp* chúng ta viết format văn bản một cách \`nhanh chóng\` và tiện lợi.

> "Lập trình không chỉ là viết mã, mà là giải quyết vấn đề bằng mã"

- Điểm danh 1
- Điểm danh 2
- Điểm danh 3

Đừng quên để lại **Like** và \`Comment\` nếu bạn thấy bài viết có ích nhé!
  `,
    views: Math.floor(Math.random() * 1000),
    status: index % 5 === 0 ? 'draft' : 'published',
}));
