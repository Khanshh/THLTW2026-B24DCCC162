import { Button, DatePicker, Form, Input, Switch, Upload, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { useEffect, useState } from 'react';
import moment from 'moment';

const FormCLB: React.FC = () => {
    const { record, isEdit, setVisibleForm, themMoiCLB, chinhSuaCLB } = useModel('cauLacBo');
    const [form] = Form.useForm();
    const [anhPreview, setAnhPreview] = useState<string>('');

    useEffect(() => {
        if (isEdit && record) {
            form.setFieldsValue({
                tenCLB: record.tenCLB,
                ngayThanhLap: record.ngayThanhLap ? moment(record.ngayThanhLap) : undefined,
                moTa: record.moTa,
                chuNhiem: record.chuNhiem,
                hoatDong: record.hoatDong,
            });
            setAnhPreview(record.anhDaiDien);
        } else {
            form.resetFields();
            form.setFieldsValue({ hoatDong: true });
            setAnhPreview('');
        }
    }, [isEdit, record]);

    const handleUploadChange = (info: any) => {
        const file = info.file?.originFileObj || info.file;
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target?.result as string;
                setAnhPreview(base64);
            };
            reader.readAsDataURL(file);
        }
    };

    const onFinish = (values: any) => {
        const payload: CauLacBo.CLBRecord = {
            id: isEdit && record ? record.id : '',
            anhDaiDien: anhPreview || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop',
            tenCLB: values.tenCLB,
            ngayThanhLap: values.ngayThanhLap ? values.ngayThanhLap.format('YYYY-MM-DD') : '',
            moTa: values.moTa || '',
            chuNhiem: values.chuNhiem,
            hoatDong: values.hoatDong ?? true,
            thanhVien: [],
        };

        if (isEdit) {
            chinhSuaCLB(payload);
            message.success('Cập nhật CLB thành công!');
        } else {
            themMoiCLB(payload);
            message.success('Thêm mới CLB thành công!');
        }
        setVisibleForm(false);
    };

    return (
        <Form form={form} layout='vertical' onFinish={onFinish} style={{ marginTop: 16 }}>
            <Form.Item label='Ảnh đại diện'>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    {anhPreview && (
                        <img
                            src={anhPreview}
                            alt='preview'
                            style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #d9d9d9' }}
                        />
                    )}
                    <Upload
                        beforeUpload={() => false}
                        onChange={handleUploadChange}
                        showUploadList={false}
                        accept='image/*'
                        maxCount={1}
                    >
                        <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                    </Upload>
                </div>
            </Form.Item>

            <Form.Item label='Tên câu lạc bộ' name='tenCLB' rules={[{ required: true, message: 'Vui lòng nhập tên CLB!' }]}>
                <Input placeholder='Nhập tên câu lạc bộ' />
            </Form.Item>

            <Form.Item label='Ngày thành lập' name='ngayThanhLap' rules={[{ required: true, message: 'Vui lòng chọn ngày thành lập!' }]}>
                <DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' placeholder='Chọn ngày thành lập' />
            </Form.Item>

            <Form.Item label='Mô tả (HTML)' name='moTa'>
                <Input.TextArea rows={4} placeholder='Nhập mô tả CLB (hỗ trợ HTML)' />
            </Form.Item>

            <Form.Item label='Chủ nhiệm CLB' name='chuNhiem' rules={[{ required: true, message: 'Vui lòng nhập tên chủ nhiệm!' }]}>
                <Input placeholder='Nhập tên chủ nhiệm CLB' />
            </Form.Item>

            <Form.Item label='Hoạt động' name='hoatDong' valuePropName='checked'>
                <Switch checkedChildren='Có' unCheckedChildren='Không' />
            </Form.Item>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <Button onClick={() => setVisibleForm(false)}>Hủy</Button>
                <Button type='primary' htmlType='submit'>
                    {isEdit ? 'Cập nhật' : 'Thêm mới'}
                </Button>
            </div>
        </Form>
    );
};

export default FormCLB;
