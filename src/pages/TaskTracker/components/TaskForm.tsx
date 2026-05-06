import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select, Button } from 'antd';
import moment from 'moment';
import type { Task, TaskPriority, TaskStatus } from '@/models/tasktracker';

const { Option } = Select;

interface TaskFormProps {
    visible: boolean;
    onCancel: () => void;
    onFinish: (values: Omit<Task, 'id'>) => void;
    initialValues?: Task;
    title: string;
}

const TaskForm: React.FC<TaskFormProps> = ({ visible, onCancel, onFinish, initialValues, title }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (visible) {
            if (initialValues) {
                form.setFieldsValue({
                    ...initialValues,
                    deadline: initialValues.deadline ? moment(initialValues.deadline) : undefined,
                });
            } else {
                form.resetFields();
            }
        }
    }, [visible, initialValues, form]);

    const handleFinish = (values: any) => {
        onFinish({
            ...values,
            deadline: values.deadline ? values.deadline.toISOString() : undefined,
            tags: values.tags || [],
        });
        form.resetFields();
    };

    return (
        <Modal
            title={title}
            visible={visible}
            onCancel={onCancel}
            footer={[
                <Button key="cancel" onClick={onCancel}>
                    Hủy
                </Button>,
                <Button key="submit" type="primary" onClick={() => form.submit()}>
                    Lưu
                </Button>,
            ]}
        >
            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <Form.Item
                    name="name"
                    label="Tên công việc"
                    rules={[{ required: true, message: 'Vui lòng nhập tên công việc!' }]}
                >
                    <Input placeholder="Nhập tên công việc" />
                </Form.Item>

                <Form.Item
                    name="description"
                    label="Mô tả"
                >
                    <Input.TextArea rows={4} placeholder="Nhập mô tả" />
                </Form.Item>

                <Form.Item
                    name="deadline"
                    label="Deadline"
                    rules={[{ required: true, message: 'Vui lòng chọn deadline!' }]}
                >
                    <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" style={{ width: '100%' }} />
                </Form.Item>

                <Form.Item
                    name="priority"
                    label="Mức độ ưu tiên"
                    initialValue="Medium"
                    rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên!' }]}
                >
                    <Select>
                        <Option value="High">Cao</Option>
                        <Option value="Medium">Trung bình</Option>
                        <Option value="Low">Thấp</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="status"
                    label="Trạng thái"
                    initialValue="Cần làm"
                    rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
                >
                    <Select>
                        <Option value="Cần làm">Cần làm</Option>
                        <Option value="Đang làm">Đang làm</Option>
                        <Option value="Hoàn thành">Hoàn thành</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="tags"
                    label="Thẻ (Tags)"
                >
                    <Select mode="tags" placeholder="Nhập thẻ..." />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default TaskForm;
