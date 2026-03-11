import React, { useState, useMemo } from 'react';
import { Tabs, Table, Button, Modal, Form, Input, Select, Space, InputNumber, message, Card, Popconfirm, Tag, List, Divider, Typography } from 'antd';
import { PlusOutlined, DeleteOutlined, EyeOutlined, MinusCircleOutlined } from '@ant-design/icons';

const { Option } = Select;
const { Title, Text } = Typography;

// --- Types ---
type MucDo = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';
interface KhoiKienThuc { id: string; ten: string; }
interface MonHoc { id: string; maMon: string; tenMon: string; soTinChi: number; }
interface CauHoi { id: string; maCauHoi: string; monHocId: string; noiDung: string; mucDo: MucDo; khoiKienThucId: string; }
interface CT { khoiKienThucId: string; mucDo: MucDo; soLuong: number; }
interface CauTrucDeThi { id: string; tenCauTruc: string; monHocId: string; chiTiet: CT[]; }
interface DeThi { id: string; tenDeThi: string; cauTrucId: string; monHocId: string; cauHoiIds: string[]; ngayTao: string; }

// --- Init Data ---
const initKKT: KhoiKienThuc[] = [
    { id: 'k1', ten: 'Tổng quan' },
    { id: 'k2', ten: 'Kỹ năng nâng cao' },
];
const initMH: MonHoc[] = [
    { id: 'm1', maMon: 'INT1339', tenMon: 'Lập trình Web', soTinChi: 3 },
    { id: 'm2', maMon: 'INT1408', tenMon: 'Công nghệ phần mềm', soTinChi: 3 },
];
const initCH: CauHoi[] = [
    { id: 'c1', maCauHoi: 'CQ1', monHocId: 'm1', khoiKienThucId: 'k1', mucDo: 'Dễ', noiDung: 'Mã HTML bắt đầu bằng thẻ nào?' },
    { id: 'c2', maCauHoi: 'CQ2', monHocId: 'm1', khoiKienThucId: 'k1', mucDo: 'Trung bình', noiDung: 'DOM là gì?' },
    { id: 'c3', maCauHoi: 'CQ3', monHocId: 'm1', khoiKienThucId: 'k2', mucDo: 'Khó', noiDung: 'Giải thích Event Loop trong JavaScript?' },
    { id: 'c4', maCauHoi: 'CQ4', monHocId: 'm1', khoiKienThucId: 'k2', mucDo: 'Dễ', noiDung: 'Làm thế nào để tạo một React Component?' },
    { id: 'c5', maCauHoi: 'CQ5', monHocId: 'm1', khoiKienThucId: 'k1', mucDo: 'Khó', noiDung: 'Cơ chế hoạt động của Virtual DOM?' },
    { id: 'c6', maCauHoi: 'CQ6', monHocId: 'm1', khoiKienThucId: 'k1', mucDo: 'Dễ', noiDung: 'CSS dùng để làm gì?' },
    { id: 'c7', maCauHoi: 'CQ7', monHocId: 'm1', khoiKienThucId: 'k1', mucDo: 'Trung bình', noiDung: 'Cách tạo layout bằng Flexbox?' },
    { id: 'c8', maCauHoi: 'CQ8', monHocId: 'm1', khoiKienThucId: 'k2', mucDo: 'Khó', noiDung: 'Webpack hoạt động như thế nào?' },
];

const MUC_DO_LIST: MucDo[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

// --- Tabs Components ---

// 1. KhoiKienThucTab
const KhoiKienThucTab = ({ data, setData }: { data: KhoiKienThuc[], setData: React.Dispatch<React.SetStateAction<KhoiKienThuc[]>> }) => {
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then(values => {
            setData([...data, { id: Date.now().toString(), ...values }]);
            setVisible(false);
            form.resetFields();
        });
    };

    const cols = [
        { title: 'Tên Khối Kiến Thức', dataIndex: 'ten' },
        {
            title: 'Hành động',
            render: (_: any, record: KhoiKienThuc) => (
                <Popconfirm title="Xoá?" onConfirm={() => setData(data.filter((d) => d.id !== record.id))}>
                    <Button danger icon={<DeleteOutlined />} size="small" />
                </Popconfirm>
            )
        }
    ];

    return (
        <div>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisible(true)} style={{ marginBottom: 16 }}>Thêm mới</Button>
            <Table dataSource={data} columns={cols} rowKey="id" pagination={{ pageSize: 5 }} />
            <Modal title="Thêm Khối Kiến Thức" visible={visible} onOk={handleOk} onCancel={() => setVisible(false)}>
                <Form form={form} layout="vertical">
                    <Form.Item name="ten" label="Tên Khối Kiến Thức" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

// 2. MonHocTab
const MonHocTab = ({ data, setData }: { data: MonHoc[], setData: React.Dispatch<React.SetStateAction<MonHoc[]>> }) => {
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then(values => {
            setData([...data, { id: Date.now().toString(), ...values }]);
            setVisible(false);
            form.resetFields();
        });
    };

    const cols = [
        { title: 'Mã Môn', dataIndex: 'maMon' },
        { title: 'Tên Môn', dataIndex: 'tenMon' },
        { title: 'Số Tín Chỉ', dataIndex: 'soTinChi' },
        {
            title: 'Hành động',
            render: (_: any, record: MonHoc) => (
                <Popconfirm title="Xoá?" onConfirm={() => setData(data.filter((d) => d.id !== record.id))}>
                    <Button danger icon={<DeleteOutlined />} size="small" />
                </Popconfirm>
            )
        }
    ];

    return (
        <div>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisible(true)} style={{ marginBottom: 16 }}>Thêm mới</Button>
            <Table dataSource={data} columns={cols} rowKey="id" pagination={{ pageSize: 5 }} />
            <Modal title="Thêm Môn Học" visible={visible} onOk={handleOk} onCancel={() => setVisible(false)}>
                <Form form={form} layout="vertical">
                    <Form.Item name="maMon" label="Mã Môn" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="tenMon" label="Tên Môn" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="soTinChi" label="Số Tín Chỉ" rules={[{ required: true }]}><InputNumber min={1} /></Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

// 3. CauHoiTab
const CauHoiTab = ({ data, setData, monHocs, kkts }: { data: CauHoi[], setData: React.Dispatch<React.SetStateAction<CauHoi[]>>, monHocs: MonHoc[], kkts: KhoiKienThuc[] }) => {
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    // filters
    const [fMon, setFMon] = useState<string>();
    const [fMucDo, setFMucDo] = useState<string>();
    const [fKkt, setFKkt] = useState<string>();

    const handleOk = () => {
        form.validateFields().then(values => {
            setData([{ id: Date.now().toString(), ...values }, ...data]);
            setVisible(false);
            form.resetFields();
        });
    };

    const filteredData = data.filter((d) =>
        (!fMon || d.monHocId === fMon) &&
        (!fMucDo || d.mucDo === fMucDo) &&
        (!fKkt || d.khoiKienThucId === fKkt)
    );

    const cols = [
        { title: 'Mã CH', dataIndex: 'maCauHoi' },
        { title: 'Nội Dung', dataIndex: 'noiDung', width: '40%' },
        { title: 'Môn học', render: (_: any, r: CauHoi) => monHocs.find((m) => m.id === r.monHocId)?.tenMon },
        { title: 'Mức Độ', dataIndex: 'mucDo', render: (t: string) => <Tag color={t === 'Dễ' ? 'green' : t === 'Trung bình' ? 'blue' : t === 'Khó' ? 'orange' : 'red'}>{t}</Tag> },
        { title: 'KKT', render: (_: any, r: CauHoi) => kkts.find((k) => k.id === r.khoiKienThucId)?.ten },
        {
            title: '',
            render: (_: any, record: CauHoi) => (
                <Popconfirm title="Xoá?" onConfirm={() => setData(data.filter((d) => d.id !== record.id))}>
                    <Button danger icon={<DeleteOutlined />} size="small" />
                </Popconfirm>
            )
        }
    ];

    return (
        <div>
            <Space style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <Space>
                    <Select placeholder="Lọc môn học" allowClear style={{ width: 150 }} onChange={setFMon}>
                        {monHocs.map((m) => <Option key={m.id} value={m.id}>{m.tenMon}</Option>)}
                    </Select>
                    <Select placeholder="Lọc mức độ" allowClear style={{ width: 120 }} onChange={setFMucDo}>
                        {MUC_DO_LIST.map(m => <Option key={m} value={m}>{m}</Option>)}
                    </Select>
                    <Select placeholder="Lọc KKT" allowClear style={{ width: 150 }} onChange={setFKkt}>
                        {kkts.map((k) => <Option key={k.id} value={k.id}>{k.ten}</Option>)}
                    </Select>
                </Space>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisible(true)}>Thêm mới</Button>
            </Space>

            <Table dataSource={filteredData} columns={cols} rowKey="id" pagination={{ pageSize: 5 }} />

            <Modal title="Thêm Câu Hỏi" visible={visible} onOk={handleOk} onCancel={() => setVisible(false)}>
                <Form form={form} layout="vertical">
                    <Form.Item name="maCauHoi" label="Mã Câu Hỏi" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="monHocId" label="Môn Học" rules={[{ required: true }]}>
                        <Select>{monHocs.map((m) => <Option key={m.id} value={m.id}>{m.tenMon}</Option>)}</Select>
                    </Form.Item>
                    <Form.Item name="khoiKienThucId" label="Khối Kiến Thức" rules={[{ required: true }]}>
                        <Select>{kkts.map((k) => <Option key={k.id} value={k.id}>{k.ten}</Option>)}</Select>
                    </Form.Item>
                    <Form.Item name="mucDo" label="Mức độ" rules={[{ required: true }]}>
                        <Select>{MUC_DO_LIST.map(m => <Option key={m} value={m}>{m}</Option>)}</Select>
                    </Form.Item>
                    <Form.Item name="noiDung" label="Nội dung" rules={[{ required: true }]}><Input.TextArea /></Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

// 4. CauTrucTab
const CauTrucTab = ({ data, setData, monHocs, kkts }: { data: CauTrucDeThi[], setData: React.Dispatch<React.SetStateAction<CauTrucDeThi[]>>, monHocs: MonHoc[], kkts: KhoiKienThuc[] }) => {
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then(values => {
            setData([{ id: Date.now().toString(), ...values }, ...data]);
            setVisible(false);
            form.resetFields();
        });
    };

    const cols = [
        { title: 'Tên Cấu Trúc', dataIndex: 'tenCauTruc' },
        { title: 'Môn học', render: (_: any, r: CauTrucDeThi) => monHocs.find((m) => m.id === r.monHocId)?.tenMon },
        { title: 'Số lượng cấu hình', render: (_: any, r: CauTrucDeThi) => r.chiTiet?.length || 0 },
        {
            title: '',
            render: (_: any, record: CauTrucDeThi) => (
                <Popconfirm title="Xoá?" onConfirm={() => setData(data.filter((d) => d.id !== record.id))}>
                    <Button danger icon={<DeleteOutlined />} size="small" />
                </Popconfirm>
            )
        }
    ];

    return (
        <div>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisible(true)} style={{ marginBottom: 16 }}>Thêm Cấu trúc</Button>
            <Table dataSource={data} columns={cols} rowKey="id" pagination={{ pageSize: 5 }} />

            <Modal title="Thêm Cấu Trúc Đề Thi" visible={visible} onOk={handleOk} onCancel={() => setVisible(false)} width={600}>
                <Form form={form} layout="vertical">
                    <Form.Item name="tenCauTruc" label="Tên Cấu Trúc" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="monHocId" label="Môn Học" rules={[{ required: true }]}>
                        <Select>{monHocs.map((m) => <Option key={m.id} value={m.id}>{m.tenMon}</Option>)}</Select>
                    </Form.Item>

                    <Divider>Chi tiết câu hỏi</Divider>
                    <Form.List name="chiTiet">
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map(({ key, name, fieldKey, ...restField }) => (
                                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'khoiKienThucId']}
                                            rules={[{ required: true, message: 'Chọn KKT' }]}
                                        >
                                            <Select placeholder="Khối kiến thức" style={{ width: 170 }}>
                                                {kkts.map((k) => <Option key={k.id} value={k.id}>{k.ten}</Option>)}
                                            </Select>
                                        </Form.Item>
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'mucDo']}
                                            rules={[{ required: true, message: 'Chọn mức độ' }]}
                                        >
                                            <Select placeholder="Mức độ" style={{ width: 130 }}>
                                                {MUC_DO_LIST.map(m => <Option key={m} value={m}>{m}</Option>)}
                                            </Select>
                                        </Form.Item>
                                        <Form.Item
                                            {...restField}
                                            name={[name, 'soLuong']}
                                            rules={[{ required: true, message: 'SL' }]}
                                        >
                                            <InputNumber placeholder="SL" min={1} style={{ width: 80 }} />
                                        </Form.Item>
                                        <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red' }} />
                                    </Space>
                                ))}
                                <Form.Item>
                                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                        Thêm điều kiện
                                    </Button>
                                </Form.Item>
                            </>
                        )}
                    </Form.List>
                </Form>
            </Modal>
        </div>
    );
}

// 5. DeThiTab
const DeThiTab = ({ data, setData, monHocs, cauTrucs, chs, kkts }: { data: DeThi[], setData: React.Dispatch<React.SetStateAction<DeThi[]>>, monHocs: MonHoc[], cauTrucs: CauTrucDeThi[], chs: CauHoi[], kkts: KhoiKienThuc[] }) => {
    const [visible, setVisible] = useState(false);
    const [viewDethi, setViewDethi] = useState<DeThi | null>(null);
    const [form] = Form.useForm();

    const [selMonId, setSelMonId] = useState<string>();
    const availableCTs = useMemo(() => cauTrucs.filter((ct) => ct.monHocId === selMonId), [selMonId, cauTrucs]);

    const handleSinhDe = () => {
        form.validateFields().then(values => {
            const ct = cauTrucs.find((c) => c.id === values.cauTrucId);
            if (!ct) return;

            const cauHoiIds: string[] = [];

            for (let dk of ct.chiTiet) {
                const matchingQ = chs.filter((c) =>
                    c.monHocId === ct.monHocId &&
                    c.khoiKienThucId === dk.khoiKienThucId &&
                    c.mucDo === dk.mucDo
                );

                if (matchingQ.length < dk.soLuong) {
                    const kktTen = kkts.find(k => k.id === dk.khoiKienThucId)?.ten;
                    message.error(`Lỗi: Không đủ câu hỏi cho [KKT: ${kktTen}, Mức: ${dk.mucDo}]. Yêu cầu: ${dk.soLuong}, Có: ${matchingQ.length}`);
                    return;
                }

                // Shuffle and pick
                const shuffled = [...matchingQ].sort(() => 0.5 - Math.random());
                cauHoiIds.push(...shuffled.slice(0, dk.soLuong).map((q) => q.id));
            }

            // Final shuffle for the exam
            cauHoiIds.sort(() => 0.5 - Math.random());

            setData([{ id: Date.now().toString(), ngayTao: new Date().toLocaleString(), cauHoiIds, ...values }, ...data]);
            message.success("Tạo đề thi thành công!");
            setVisible(false);
            form.resetFields();
        });
    };

    const cols = [
        { title: 'Tên Đề Thi', dataIndex: 'tenDeThi' },
        { title: 'Môn học', render: (_: any, r: DeThi) => monHocs.find((m) => m.id === r.monHocId)?.tenMon },
        { title: 'Số lượng câu', render: (_: any, r: DeThi) => r.cauHoiIds?.length },
        { title: 'Ngày tạo', dataIndex: 'ngayTao' },
        {
            title: 'Hành động',
            render: (_: any, record: DeThi) => (
                <Space>
                    <Button icon={<EyeOutlined />} size="small" onClick={() => setViewDethi(record)}>Xem Đề</Button>
                    <Popconfirm title="Xoá?" onConfirm={() => setData(data.filter((d) => d.id !== record.id))}>
                        <Button danger icon={<DeleteOutlined />} size="small" />
                    </Popconfirm>
                </Space>
            )
        }
    ];

    const renderDeThiDetail = () => {
        if (!viewDethi) return null;
        const questions = viewDethi.cauHoiIds.map(id => chs.find(c => c.id === id)).filter(x => x) as CauHoi[];
        return (
            <List
                dataSource={questions}
                renderItem={(item, idx) => (
                    <List.Item>
                        <Text strong>Câu {idx + 1}:</Text> {item.noiDung}
                        <Tag style={{ marginLeft: 8 }}>{item.mucDo}</Tag>
                    </List.Item>
                )}
            />
        );
    }

    return (
        <div>
            <Button type="primary" onClick={() => setVisible(true)} style={{ marginBottom: 16 }}>Tạo Đề Thi Mới</Button>
            <Table dataSource={data} columns={cols} rowKey="id" pagination={{ pageSize: 5 }} />

            <Modal title="Sinh Đề Thi" visible={visible} onOk={handleSinhDe} onCancel={() => setVisible(false)}>
                <Form form={form} layout="vertical">
                    <Form.Item name="tenDeThi" label="Tên Đề Thi" rules={[{ required: true }]}><Input /></Form.Item>
                    <Form.Item name="monHocId" label="Môn Học" rules={[{ required: true }]}>
                        <Select onChange={setSelMonId}>{monHocs.map((m) => <Option key={m.id} value={m.id}>{m.tenMon}</Option>)}</Select>
                    </Form.Item>
                    <Form.Item name="cauTrucId" label="Chọn Cấu Trúc Đề" rules={[{ required: true }]}>
                        <Select disabled={!selMonId}>
                            {availableCTs.length > 0 ? availableCTs.map((ct) => <Option key={ct.id} value={ct.id}>{ct.tenCauTruc}</Option>) : <Option disabled value="">Vui lòng thêm cấu trúc trước</Option>}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>

            <Modal title={viewDethi?.tenDeThi} visible={!!viewDethi} onOk={() => setViewDethi(null)} onCancel={() => setViewDethi(null)} width={700}>
                {renderDeThiDetail()}
            </Modal>
        </div>
    );
}

// --- MAIN ---
const TH02_Bai2: React.FC = () => {
    const [khoiKienThucs, setKhoiKienThucs] = useState<KhoiKienThuc[]>(initKKT);
    const [monHocs, setMonHocs] = useState<MonHoc[]>(initMH);
    const [cauHois, setCauHois] = useState<CauHoi[]>(initCH);
    const [cauTrucs, setCauTrucs] = useState<CauTrucDeThi[]>([]);
    const [deThis, setDeThis] = useState<DeThi[]>([]);

    return (
        <Card title="Bài 2: Hệ thống quản lý ngân hàng câu hỏi & Sinh đề thi">
            <Tabs defaultActiveKey="1">
                <Tabs.TabPane tab="Khối Kiến Thức" key="1">
                    <KhoiKienThucTab data={khoiKienThucs} setData={setKhoiKienThucs} />
                </Tabs.TabPane>
                <Tabs.TabPane tab="Môn Học" key="2">
                    <MonHocTab data={monHocs} setData={setMonHocs} />
                </Tabs.TabPane>
                <Tabs.TabPane tab="Ngân Hàng Câu Hỏi" key="3">
                    <CauHoiTab data={cauHois} setData={setCauHois} monHocs={monHocs} kkts={khoiKienThucs} />
                </Tabs.TabPane>
                <Tabs.TabPane tab="Cấu Trúc Đề Thi" key="4">
                    <CauTrucTab data={cauTrucs} setData={setCauTrucs} monHocs={monHocs} kkts={khoiKienThucs} />
                </Tabs.TabPane>
                <Tabs.TabPane tab="Đề Thi" key="5">
                    <DeThiTab data={deThis} setData={setDeThis} monHocs={monHocs} cauTrucs={cauTrucs} chs={cauHois} kkts={khoiKienThucs} />
                </Tabs.TabPane>
            </Tabs>
        </Card>
    );
};
export default TH02_Bai2;
