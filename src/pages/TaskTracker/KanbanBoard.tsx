import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Button, Row, Col, Typography, Tag, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';
import { PageContainer } from '@ant-design/pro-layout';
import TaskForm from './components/TaskForm';
import type { Task, TaskStatus } from '@/models/tasktracker';
import './kanban.less';

const { Title, Text } = Typography;

const COLUMNS: { id: TaskStatus; title: string; color: string }[] = [
    { id: 'Cần làm', title: 'Cần làm', color: '#f0f2f5' },
    { id: 'Đang làm', title: 'Đang làm', color: '#e6f7ff' },
    { id: 'Hoàn thành', title: 'Hoàn thành', color: '#f6ffed' },
];

const PriorityColors: Record<string, string> = {
    High: 'red',
    Medium: 'orange',
    Low: 'green',
};

const KanbanBoard: React.FC = () => {
    const { tasks, updateTaskStatus, addTask, removeTask, updateTask } = useModel('tasktracker');
    const [formVisible, setFormVisible] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

    const handleDragEnd = (result: DropResult) => {
        if (!result.destination) return;

        const { source, destination, draggableId } = result;
        if (source.droppableId !== destination.droppableId) {
            updateTaskStatus(draggableId, destination.droppableId as TaskStatus);
        }
    };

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

    return (
        <PageContainer
            title="Kanban Board"
            extra={[
                <Button key="add" type="primary" icon={<PlusOutlined />} onClick={() => openForm()}>
                    Thêm công việc
                </Button>,
            ]}
        >
            <DragDropContext onDragEnd={handleDragEnd}>
                <Row gutter={16} align="stretch" style={{ minHeight: 'calc(100vh - 200px)' }}>
                    {COLUMNS.map((col) => {
                        const colTasks = tasks.filter((t) => t.status === col.id);

                        return (
                            <Col span={8} key={col.id}>
                                <div
                                    style={{
                                        backgroundColor: col.color,
                                        padding: 16,
                                        borderRadius: 8,
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}
                                >
                                    <Title level={4} style={{ textAlign: 'center', marginBottom: 16 }}>
                                        {col.title} ({colTasks.length})
                                    </Title>
                                    <Droppable droppableId={col.id}>
                                        {(provided) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.droppableProps}
                                                style={{ flexGrow: 1, minHeight: 100 }}
                                            >
                                                {colTasks.map((task, index) => {
                                                    const isOverdue =
                                                        task.status !== 'Hoàn thành' && moment(task.deadline).isBefore(moment());

                                                    return (
                                                        <Draggable key={task.id} draggableId={task.id} index={index}>
                                                            {(provided, snapshot) => (
                                                                <Card
                                                                    ref={provided.innerRef}
                                                                    {...provided.draggableProps}
                                                                    {...provided.dragHandleProps}
                                                                    style={{
                                                                        marginBottom: 16,
                                                                        borderRadius: 6,
                                                                        boxShadow: snapshot.isDragging
                                                                            ? '0 4px 8px rgba(0,0,0,0.2)'
                                                                            : '0 1px 2px rgba(0,0,0,0.1)',
                                                                        ...(isOverdue && { border: '1px solid #f5222d' }),
                                                                    }}
                                                                    size="small"
                                                                    title={<Text strong>{task.name}</Text>}
                                                                    extra={
                                                                        <Space size="small">
                                                                            <EditOutlined
                                                                                style={{ color: '#1890ff', cursor: 'pointer' }}
                                                                                onClick={() => openForm(task)}
                                                                            />
                                                                            <DeleteOutlined
                                                                                style={{ color: '#f5222d', cursor: 'pointer' }}
                                                                                onClick={() => removeTask(task.id)}
                                                                            />
                                                                        </Space>
                                                                    }
                                                                >
                                                                    {task.description && (
                                                                        <div style={{ marginBottom: 8, color: '#595959' }}>
                                                                            {task.description}
                                                                        </div>
                                                                    )}
                                                                    <div style={{ marginBottom: 8 }}>
                                                                        <Tag color={PriorityColors[task.priority] || 'blue'}>
                                                                            {task.priority === 'High'
                                                                                ? 'Cao'
                                                                                : task.priority === 'Medium'
                                                                                    ? 'Trung bình'
                                                                                    : 'Thấp'}
                                                                        </Tag>
                                                                    </div>
                                                                    <div style={{ marginBottom: 8 }}>
                                                                        {task.tags?.map((tag) => (
                                                                            <Tag key={tag} style={{ marginBottom: 4 }}>
                                                                                {tag}
                                                                            </Tag>
                                                                        ))}
                                                                    </div>
                                                                    <div>
                                                                        <Text type="secondary" style={{ fontSize: '12px' }}>
                                                                            Hạn: {moment(task.deadline).format('DD/MM/YYYY HH:mm')}
                                                                        </Text>
                                                                        {isOverdue && (
                                                                            <Tag color="error" style={{ marginLeft: 8 }}>
                                                                                Quá hạn
                                                                            </Tag>
                                                                        )}
                                                                    </div>
                                                                </Card>
                                                            )}
                                                        </Draggable>
                                                    );
                                                })}
                                                {provided.placeholder}
                                            </div>
                                        )}
                                    </Droppable>
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </DragDropContext>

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

export default KanbanBoard;
