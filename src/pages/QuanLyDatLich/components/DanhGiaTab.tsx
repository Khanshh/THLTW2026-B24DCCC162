import React, { useState } from 'react';
import {
    Modal,
    Input,
    message,
    Rate,
    List,
    Comment,
    Avatar,
    Tooltip,
    Typography,
} from 'antd';
import {
    MessageOutlined,
} from '@ant-design/icons';
import { DanhGia, NhanVien } from '../types';

const { TextArea } = Input;
const { Text } = Typography;

const DanhGiaTab = ({
    data,
    setData,
    nhanViens,
}: {
    data: DanhGia[];
    setData: React.Dispatch<React.SetStateAction<DanhGia[]>>;
    nhanViens: NhanVien[];
}) => {
    const [replyVisible, setReplyVisible] = useState(false);
    const [targetRating, setTargetRating] = useState<DanhGia | null>(null);
    const [replyContent, setReplyContent] = useState('');

    const handleOpenReply = (record: DanhGia) => {
        setTargetRating(record);
        setReplyContent(record.phanHoi || '');
        setReplyVisible(true);
    };

    const handleOkReply = () => {
        if (!targetRating) return;
        setData(data.map((d) => (d.id === targetRating.id ? { ...d, phanHoi: replyContent } : d)));
        message.success('Đã gửi phản hồi!');
        setReplyVisible(false);
    };

    return (
        <div>
            <List
                className="comment-list"
                header={`${data.length} Đánh giá từ khách hàng`}
                itemLayout="horizontal"
                dataSource={data}
                renderItem={(item) => (
                    <li>
                        <Comment
                            actions={[
                                <span key="comment-basic-reply-to" onClick={() => handleOpenReply(item)}>
                                    <MessageOutlined /> {item.phanHoi ? 'Sửa phản hồi' : 'Phản hồi'}
                                </span>,
                            ]}
                            author={item.khachHang}
                            avatar={<Avatar src="https://joeschmoe.io/api/v1/random" alt={item.khachHang} />}
                            content={
                                <div>
                                    <Rate disabled defaultValue={item.sao} style={{ fontSize: 14 }} />
                                    <p style={{ marginTop: 8 }}>{item.noiDung}</p>
                                    <p style={{ fontSize: 12, color: '#8c8c8c' }}>
                                        Nhân viên: {nhanViens.find((n) => n.id === item.nhanVienId)?.tenNhanVien}
                                    </p>
                                    {item.phanHoi && (
                                        <div
                                            style={{
                                                marginTop: 12,
                                                padding: 12,
                                                background: '#f5f5f5',
                                                borderRadius: 4,
                                            }}
                                        >
                                            <Text strong>Phản hồi từ nhân viên:</Text>
                                            <p style={{ marginBottom: 0 }}>{item.phanHoi}</p>
                                        </div>
                                    )}
                                </div>
                            }
                            datetime={
                                <Tooltip title={item.thoiGian}>
                                    <span>{item.thoiGian}</span>
                                </Tooltip>
                            }
                        />
                    </li>
                )}
            />

            <Modal
                title="Phản hồi đánh giá"
                visible={replyVisible}
                onOk={handleOkReply}
                onCancel={() => setReplyVisible(false)}
            >
                <p>
                    Phản hồi cho khách hàng <b>{targetRating?.khachHang}</b>:
                </p>
                <TextArea
                    rows={4}
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder="Nhập nội dung phản hồi từ nhân viên..."
                />
            </Modal>
        </div>
    );
};

export default DanhGiaTab;
