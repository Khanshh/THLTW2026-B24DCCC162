import React, { useState, useMemo } from 'react';
import { Table, Button, Input, Space, Tag, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';
import { PageContainer } from '@ant-design/pro-layout';
import TaskForm from './components/TaskForm';
import type { Task } from '@/models/tasktracker';

const { Search } = Input;

const PriorityColors: Record<string, string> = {
    High: 'red',
    Medium: 'orange',
    Low: 'green',
};

const TaskList: React.FC = () => {
    const { tasks, addTask, updateTask, removeTask } = useModel('tasktracker');
    const [searchText, setSearchText] = useState('');
    const [formVisible, setFormVisible] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) =>
            task.name.toLowerCase().includes(searchText.toLowerCase())
        );
    }, [tasks, searchText]);

    const openForm = (task?: Task) => {
        setEditingTask(task);
        setFormVisible(true);
    };

    const handleFormFinish = (values: Omit<Task, 'id'>) => {
        if (editingTask) {
            updateTask(editingTask.id, values);
        } else {
            addTask(values);
        }
        setFormVisible(false);
    };

    const columns = [
        {
            title: 'Tên công việc',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Mô tả',
            dataIndex: 'description',
            key: 'description',
            ellipsis: true,
        },
        {
            title: 'Mức độ ưu tiên',
            dataIndex: 'priority',
            key: 'priority',
            render: (priority: string) => (
                <Tag color={PriorityColors[priority] || 'blue'}>
                    {priority === 'High' ? 'Cao' : priority === 'Medium' ? 'Trung bình' : 'Thấp'}
                </Tag>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            filters: [
                { text: 'Cần làm', value: 'Cần làm' },
                { text: 'Đang làm', value: 'Đang làm' },
                { text: 'Hoàn thành', value: 'Hoàn thành' },
            ],
            onFilter: (value: any, record: Task) => record.status === value,
            render: (status: string) => {
                let color = 'default';
                if (status === 'Cần làm') color = 'default';
                if (status === 'Đang làm') color = 'processing';
                if (status === 'Hoàn thành') color = 'success';
                return <Tag color={color}>{status}</Tag>;
            },
        },
        {
            title: 'Deadline',
            dataIndex: 'deadline',
            key: 'deadline',
            sorter: (a: Task, b: Task) => moment(a.deadline).valueOf() - moment(b.deadline).valueOf(),
            render: (deadline: string, record: Task) => {
                const isOverdue = record.status !== 'Hoàn thành' && moment(deadline).isBefore(moment());
                return (
                    <span style={{ color: isOverdue ? '#f5222d' : undefined }}>
                        {moment(deadline).format('DD/MM/YYYY HH:mm')}
                        {isOverdue && ' (Quá hạn)'}
                    </span>
                );
            },
        },
        {
            title: 'Thẻ (Tags)',
            dataIndex: 'tags',
            key: 'tags',
            render: (tags: string[]) => (
                <>
                    {tags?.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                    ))}
                </>
            ),
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_: any, record: Task) => (
                <Space size="middle">
                    <Button
                        type="text"
                        icon={<EditOutlined style={{ color: '#1890ff' }} />}
                        onClick={() => openForm(record)}
                    />
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa công việc này?"
                        onConfirm={() => removeTask(record.id)}
                        okText="Có"
                        cancelText="Không"
                    >
                        <Button type="text" icon={<DeleteOutlined style={{ color: '#f5222d' }} />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <PageContainer
            title="Danh sách công việc"
            extra={[
                <Search
                    key="search"
                    placeholder="Tìm kiếm theo tên"
                    onSearch={(value) => setSearchText(value)}
                    onChange={(e) => setSearchText(e.target.value)}
                    style={{ width: 250 }}
                    allowClear
                />,
                <Button key="add" type="primary" icon={<PlusOutlined />} onClick={() => openForm()}>
                    Thêm công việc
                </Button>,
            ]}
        >
            <Table<Task>
                columns={columns}
                dataSource={filteredTasks}
                rowKey="id"
                pagination={{ defaultPageSize: 10, showSizeChanger: true }}
            />

            <TaskForm
                visible={formVisible}
                onCancel={() => setFormVisible(false)}
                onFinish={handleFormFinish}
                initialValues={editingTask}
                title={editingTask ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
            />
        </PageContainer>
    );
};

export default TaskList;
