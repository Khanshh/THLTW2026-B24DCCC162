import { Button, Card, Col, Row, Space, Typography, Table, Tag } from 'antd';
import React, { useState } from 'react';

const { Title, Text } = Typography;

type Choice = 'Kéo' | 'Búa' | 'Bao';
type Result = 'Thắng' | 'Thua' | 'Hòa';

interface HistoryRecord {
    key: string;
    round: number;
    player: Choice;
    computer: Choice;
    result: Result;
}

const choices: Choice[] = ['Kéo', 'Búa', 'Bao'];

const getComputerChoice = (): Choice => choices[Math.floor(Math.random() * 3)];

const getResult = (player: Choice, computer: Choice): Result => {
    if (player === computer) return 'Hòa';
    if (
        (player === 'Kéo' && computer === 'Bao') ||
        (player === 'Búa' && computer === 'Kéo') ||
        (player === 'Bao' && computer === 'Búa')
    ) {
        return 'Thắng';
    }
    return 'Thua';
};

const TH02: React.FC = () => {
    const [history, setHistory] = useState<HistoryRecord[]>([]);
    const [playerScore, setPlayerScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0);

    const handlePlay = (playerChoice: Choice) => {
        const computerChoice = getComputerChoice();
        const result = getResult(playerChoice, computerChoice);

        if (result === 'Thắng') setPlayerScore((prev) => prev + 1);
        if (result === 'Thua') setComputerScore((prev) => prev + 1);

        const newRecord: HistoryRecord = {
            key: Date.now().toString(),
            round: history.length + 1,
            player: playerChoice,
            computer: computerChoice,
            result,
        };

        setHistory([newRecord, ...history]);
    };

    const columns = [
        {
            title: 'Ván',
            dataIndex: 'round',
            key: 'round',
        },
        {
            title: 'Người chơi',
            dataIndex: 'player',
            key: 'player',
            render: (text: string) => <Tag color="blue">{text}</Tag>,
        },
        {
            title: 'Máy tính',
            dataIndex: 'computer',
            key: 'computer',
            render: (text: string) => <Tag color="red">{text}</Tag>,
        },
        {
            title: 'Kết quả',
            dataIndex: 'result',
            key: 'result',
            render: (result: Result) => {
                let color = result === 'Thắng' ? 'green' : result === 'Thua' ? 'volcano' : 'geekblue';
                return <Tag color={color}>{result}</Tag>;
            },
        },
    ];

    return (
        <Card title="Bài 1: Trò chơi Oẳn Tù Tì">
            <Row gutter={[16, 16]}>
                <Col span={24} style={{ textAlign: 'center' }}>
                    <Title level={3}>Tỉ số</Title>
                    <Text strong style={{ fontSize: '20px', color: '#1890ff' }}>Người chơi: {playerScore}</Text>
                    <span style={{ margin: '0 16px', fontSize: '20px' }}>-</span>
                    <Text strong style={{ fontSize: '20px', color: '#f5222d' }}>Máy tính: {computerScore}</Text>
                </Col>

                <Col span={24} style={{ textAlign: 'center', marginTop: '20px' }}>
                    <Title level={4}>Bạn chọn gì?</Title>
                    <Space size="large">
                        <Button type="primary" size="large" onClick={() => handlePlay('Kéo')}>
                            ✂️ Kéo
                        </Button>
                        <Button type="primary" size="large" onClick={() => handlePlay('Búa')}>
                            🔨 Búa
                        </Button>
                        <Button type="primary" size="large" onClick={() => handlePlay('Bao')}>
                            ✋ Bao
                        </Button>
                    </Space>
                </Col>

                <Col span={24} style={{ marginTop: '20px' }}>
                    <Title level={4}>Lịch sử đấu</Title>
                    <Table dataSource={history} columns={columns} pagination={{ pageSize: 5 }} />
                </Col>
            </Row>
        </Card>
    );
};

export default TH02;
