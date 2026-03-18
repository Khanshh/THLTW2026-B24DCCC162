import React, { useState } from 'react';
import {
    Table,
    Button,
    Modal,
    Form,
    Input,
    Select,
    Space,
    InputNumber,
    message,
    Popconfirm,
    TimePicker,
    Divider,
    Tag,
    Rate,
} from 'antd';
import {
    PlusOutlined,
    DeleteOutlined,
    EditOutlined,
    MinusCircleOutlined,
} from '@ant-design/icons';
import moment from 'moment';
import { NhanVien, DanhGia, DAYS_OF_WEEK } from '../types';

const { Option } = Select;

const NhanVienTab = ({
    data,
    setData,
    danhGias,
}: {
    data: NhanVien[];
    setData: React.Dispatch<React.SetStateAction<NhanVien[]>>;
    danhGias: DanhGia[];
}) => {
    const [visible, setVisible] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    const handleOpenAdd = () => {
        setEditingId(null);
        form.resetFields();
        form.setFieldsValue({
            lichLamViecF: [
                { thu: '2', thoiGian: [moment('09:00', 'HH:mm'), moment('17:00', 'HH:mm')] },
            ],
        });
        setVisible(true);
    };

    const handleOpenEdit = (record: NhanVien) => {
        setEditingId(record.id);
        const mappedLich = record.lichLamViec.map((l) => {
            const arr = l.thoiGianTruyenHang.split(' - ');
            return {
                thu: l.thu,
                thoiGian: [moment(arr[0], 'HH:mm'), moment(arr[1], 'HH:mm')],
            };
        });

        form.setFieldsValue({
            tenNhanVien: record.tenNhanVien,
            soKhachToiDa: record.soKhachToiDa,
            lichLamViecF: mappedLich,
        });
        setVisible(true);
    };

    const handleOk = () => {
        form.validateFields().then((values) => {
            const lichLuu = (values.lichLamViecF || []).map((l: any) => {
                return {
                    thu: l.thu,
                    thoiGianTruyenHang: l.thoiGian[0].format('HH:mm') + ' - ' + l.thoiGian[1].format('HH:mm'),
                };
            });

            const newData: NhanVien = {
                id: editingId ? editingId : Date.now().toString(),
                tenNhanVien: values.tenNhanVien,
                soKhachToiDa: values.soKhachToiDa,
                lichLamViec: lichLuu,
            };

            if (editingId) {
                setData(data.map((item) => (item.id === editingId ? newData : item)));
                message.success('Cập nhật thành công');
            } else {
                setData([...data, newData]);
                message.success('Thêm mới thành công');
            }

            setVisible(false);
            form.resetFields();
        });
    };

    const cols = [
        { title: 'Tên Nhân Viên', dataIndex: 'tenNhanVien' },
        { title: 'Số Khách Tối Đa/Ngày', dataIndex: 'soKhachToiDa' },
        {
            title: 'Đánh giá trung bình',
            render: (_: any, record: NhanVien) => {
                const ratings = danhGias.filter((d) => d.nhanVienId === record.id);
                if (ratings.length === 0) return <span>Chưa có đánh giá</span>;
                const avg = ratings.reduce((sum, current) => sum + current.sao, 0) / ratings.length;
                return (
                    <Space>
                        <Rate disabled defaultValue={avg} allowHalf style={{ fontSize: 14 }} />
                        <span>({avg.toFixed(1)})</span>
                    </Space>
                );
            },
        },
        {
            title: 'Lịch Làm Việc',
            render: (_: any, record: NhanVien) => {
                return (
                    <div>
                        {record.lichLamViec.map((l, i) => {
                            const dayLabel = DAYS_OF_WEEK.find((d) => d.value === l.thu)?.label || l.thu;
                            return (
                                <div key={i}>
                                    <Tag color="blue">
                                        {dayLabel}: {l.thoiGianTruyenHang}
                                    </Tag>
                                </div>
                            );
                        })}
                    </div>
                );
            },
        },
        {
            title: 'Hành động',
            render: (_: any, record: NhanVien) => (
                <Space>
                    <Button
                        type="primary"
                        ghost
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => handleOpenEdit(record)}
                    />
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xoá?"
                        onConfirm={() => {
                            setData(data.filter((d) => d.id !== record.id));
                            message.success('Xoá thành công');
                        }}
                    >
                        <Button danger icon={<DeleteOutlined />} size="small" />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleOpenAdd}
                style={{ marginBottom: 16 }}
            >
                Thêm Nhân Viên Mới
            </Button>
            <Table dataSource={data} columns={cols} rowKey="id" pagination={{ pageSize: 5 }} />

            <Modal
                title={editingId ? 'Sửa thông tin Nhân Viên' : 'Thêm Nhân Viên'}
                visible={visible}
                onOk={handleOk}
                onCancel={() => setVisible(false)}
                width={600}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="tenNhanVien"
                        label="Tên Nhân Viên"
                        rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}
                    >
                        <Input placeholder="Nhập tên nhân viên" />
                    </Form.Item>
                    <Form.Item
                        name="soKhachToiDa"
                        label="Số Khách Tối Đa Phục Vụ/Ngày"
                        rules={[{ required: true, message: 'Vui lòng nhập số khách tối đa!' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} placeholder="Ví dụ: 10" />
                    </Form.Item>

                    <Divider>Lịch Làm Việc</Divider>
                    <Form.List name="lichLamViecF">
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map(({ key, name, fieldKey, ...restField }) => (
                                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'thu']}
                                            rules={[{ required: true, message: 'Chọn ngày' }]}
                                        >
                                            <Select placeholder="Chọn ngày làm" style={{ width: 120 }}>
                                                {DAYS_OF_WEEK.map((d) => (
                                                    <Option key={d.value} value={d.value}>
                                                        {d.label}
                                                    </Option>
                                                ))}
                                            </Select>
                                        </Form.Item>
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'thoiGian']}
                                            rules={[{ required: true, message: 'Chọn t/gian' }]}
                                        >
                                            <TimePicker.RangePicker format="HH:mm" style={{ width: 250 }} />
                                        </Form.Item>
                                        <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                                    </Space>
                                ))}
                                <Form.Item>
                                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                        Thêm lịch làm việc
                                    </Button>
                                </Form.Item>
                            </>
                        )}
                    </Form.List>
                </Form>
            </Modal>
        </div>
    );
};

export default NhanVienTab;
