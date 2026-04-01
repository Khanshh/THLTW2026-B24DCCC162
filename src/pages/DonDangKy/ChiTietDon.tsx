import { Descriptions, Tag, Timeline, Typography, Empty } from 'antd';
import moment from 'moment';

const { Text, Paragraph } = Typography;

interface ChiTietDonProps {
    record: CauLacBo.DonDangKy;
}

const ChiTietDon: React.FC<ChiTietDonProps> = ({ record }) => {
    if (!record) return null;

    const getTrangThaiTag = (trangThai: string) => {
        switch (trangThai) {
            case 'Approved':
                return <Tag color='green'>Đã duyệt</Tag>;
            case 'Rejected':
                return <Tag color='red'>Từ chối</Tag>;
            default:
                return <Tag color='orange'>Chờ duyệt</Tag>;
        }
    };

    return (
        <Descriptions bordered column={2} size='small' style={{ marginBottom: 16 }}>
            <Descriptions.Item label='Họ tên'><Text strong>{record.hoTen}</Text></Descriptions.Item>
            <Descriptions.Item label='Giới tính'>{record.gioiTinh}</Descriptions.Item>
            <Descriptions.Item label='Email'>{record.email}</Descriptions.Item>
            <Descriptions.Item label='SĐT'>{record.soDienThoai}</Descriptions.Item>
            <Descriptions.Item label='Địa chỉ' span={2}>{record.diaChi}</Descriptions.Item>
            <Descriptions.Item label='Sở trường' span={2}>{record.soTruong || '—'}</Descriptions.Item>
            <Descriptions.Item label='CLB đăng ký'>{record.tenCLB}</Descriptions.Item>
            <Descriptions.Item label='Ngày đăng ký'>{record.ngayDangKy ? moment(record.ngayDangKy).format('DD/MM/YYYY') : ''}</Descriptions.Item>
            <Descriptions.Item label='Lý do đăng ký' span={2}>
                <Paragraph style={{ marginBottom: 0 }}>{record.lyDoDangKy}</Paragraph>
            </Descriptions.Item>
            <Descriptions.Item label='Trạng thái'>{getTrangThaiTag(record.trangThai)}</Descriptions.Item>
            {record.ghiChu && (
                <Descriptions.Item label='Ghi chú'><Text type='danger'>{record.ghiChu}</Text></Descriptions.Item>
            )}
        </Descriptions>
    );
};

interface LichSuThaoTacProps {
    lichSu: CauLacBo.LichSuThaoTac[];
}

const LichSuThaoTac: React.FC<LichSuThaoTacProps> = ({ lichSu }) => {
    if (!lichSu || lichSu.length === 0) {
        return <Empty description='Chưa có lịch sử thao tác' />;
    }

    return (
        <Timeline style={{ marginTop: 16 }}>
            {lichSu.map((ls) => (
                <Timeline.Item
                    key={ls.id}
                    color={ls.hanhDong === 'Approved' ? 'green' : ls.hanhDong === 'Rejected' ? 'red' : 'blue'}
                >
                    <div>
                        <Text strong>{ls.nguoiThucHien}</Text> đã{' '}
                        <Text strong>{ls.hanhDong === 'Approved' ? 'duyệt' : ls.hanhDong === 'Rejected' ? 'từ chối' : 'cập nhật'}</Text>{' '}
                        vào lúc <Text>{moment(ls.thoiGian).format('HH:mm DD/MM/YYYY')}</Text>
                    </div>
                    {ls.lyDo && <div>Lý do: {ls.lyDo}</div>}
                    {ls.ghiChu && <div style={{ color: '#888' }}>Ghi chú: {ls.ghiChu}</div>}
                </Timeline.Item>
            ))}
        </Timeline>
    );
};

export { ChiTietDon, LichSuThaoTac };
