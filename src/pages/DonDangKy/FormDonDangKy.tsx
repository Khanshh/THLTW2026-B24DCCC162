import { Button, Form, Input, Select, Radio } from 'antd';
import { useModel } from 'umi';
import { useEffect } from 'react';

const FormDonDangKy: React.FC = () => {
    const { recordDon, isEditDon, setVisibleFormDon, themDon, chinhSuaDon } = useModel('donDangKy');
    const { danhSachCLB } = useModel('cauLacBo');
    const [form] = Form.useForm();

    useEffect(() => {
        if (isEditDon && recordDon) {
            form.setFieldsValue({
                hoTen: recordDon.hoTen,
                email: recordDon.email,
                soDienThoai: recordDon.soDienThoai,
                gioiTinh: recordDon.gioiTinh,
                diaChi: recordDon.diaChi,
                soTruong: recordDon.soTruong,
                cauLacBoId: recordDon.cauLacBoId,
                lyDoDangKy: recordDon.lyDoDangKy,
            });
        } else {
            form.resetFields();
            form.setFieldsValue({ gioiTinh: 'Nam' });
        }
    }, [isEditDon, recordDon]);

    const onFinish = (values: any) => {
        const clb = danhSachCLB.find((c: CauLacBo.CLBRecord) => c.id === values.cauLacBoId);
        const payload: CauLacBo.DonDangKy = {
            id: isEditDon && recordDon ? recordDon.id : '',
            hoTen: values.hoTen,
            email: values.email,
            soDienThoai: values.soDienThoai,
            gioiTinh: values.gioiTinh,
            diaChi: values.diaChi,
            soTruong: values.soTruong,
            cauLacBoId: values.cauLacBoId,
            tenCLB: clb?.tenCLB || '',
            lyDoDangKy: values.lyDoDangKy,
            trangThai: isEditDon && recordDon ? recordDon.trangThai : 'Pending',
            ghiChu: isEditDon && recordDon ? recordDon.ghiChu : '',
            ngayDangKy: isEditDon && recordDon ? recordDon.ngayDangKy : '',
            lichSu: [],
        };

        if (isEditDon) {
            chinhSuaDon(payload);
        } else {
            themDon(payload);
        }
        setVisibleFormDon(false);
    };

    const clbOptions = danhSachCLB
        .filter((c: CauLacBo.CLBRecord) => c.hoatDong)
        .map((c: CauLacBo.CLBRecord) => ({ value: c.id, label: c.tenCLB }));

    return (
        <Form form={form} layout='vertical' onFinish={onFinish} style={{ marginTop: 8 }}>
            <Form.Item
                label='Họ tên'
                name='hoTen'
                rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
            >
                <Input placeholder='Nhập họ tên ứng viên' />
            </Form.Item>

            <div style={{ display: 'flex', gap: 16 }}>
                <Form.Item
                    label='Email'
                    name='email'
                    rules={[
                        { required: true, message: 'Vui lòng nhập email!' },
                        { type: 'email', message: 'Email không hợp lệ!' },
                    ]}
                    style={{ flex: 1 }}
                >
                    <Input placeholder='Nhập email' />
                </Form.Item>
                <Form.Item
                    label='Số điện thoại'
                    name='soDienThoai'
                    rules={[{ required: true, message: 'Vui lòng nhập SĐT!' }]}
                    style={{ flex: 1 }}
                >
                    <Input placeholder='Nhập số điện thoại' />
                </Form.Item>
            </div>

            <Form.Item
                label='Giới tính'
                name='gioiTinh'
                rules={[{ required: true, message: 'Vui lòng chọn giới tính!' }]}
            >
                <Radio.Group>
                    <Radio value='Nam'>Nam</Radio>
                    <Radio value='Nữ'>Nữ</Radio>
                    <Radio value='Khác'>Khác</Radio>
                </Radio.Group>
            </Form.Item>

            <Form.Item
                label='Địa chỉ'
                name='diaChi'
                rules={[{ required: true, message: 'Vui lòng nhập địa chỉ!' }]}
            >
                <Input placeholder='Nhập địa chỉ' />
            </Form.Item>

            <Form.Item label='Sở trường' name='soTruong'>
                <Input.TextArea rows={2} placeholder='Nhập sở trường, kỹ năng nổi bật' />
            </Form.Item>

            <Form.Item
                label='Câu lạc bộ muốn đăng ký'
                name='cauLacBoId'
                rules={[{ required: true, message: 'Vui lòng chọn CLB!' }]}
            >
                <Select options={clbOptions} placeholder='Chọn câu lạc bộ' showSearch optionFilterProp='label' />
            </Form.Item>

            <Form.Item
                label='Lý do đăng ký'
                name='lyDoDangKy'
                rules={[{ required: true, message: 'Vui lòng nhập lý do!' }]}
            >
                <Input.TextArea rows={3} placeholder='Nhập lý do muốn tham gia CLB' />
            </Form.Item>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
                <Button onClick={() => setVisibleFormDon(false)}>Hủy</Button>
                <Button type='primary' htmlType='submit'>
                    {isEditDon ? 'Cập nhật' : 'Thêm mới'}
                </Button>
            </div>
        </Form>
    );
};

export default FormDonDangKy;
