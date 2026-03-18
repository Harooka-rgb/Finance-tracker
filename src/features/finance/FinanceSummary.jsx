import React from 'react';
import { Statistic, Row, Col, Card, Divider } from 'antd';
import { useSelector } from 'react-redux';
import { ArrowUpCircle, ArrowDownCircle, Banknote } from 'lucide-react';

const FinanceSummary = () => {
  const items = useSelector((state) => state.finance.items);

  const income = items
    .filter(i => i.category === 'Доход')
    .reduce((acc, i) => acc + i.amount, 0);
    
  const expense = items
    .filter(i => i.category === 'Траты')
    .reduce((acc, i) => acc + i.amount, 0);

  const balance = income - expense;

  return (
    <div style={{ marginBottom: 20 }}>
      <Card>
        <Statistic 
          title="Текущий баланс" 
          value={balance} 
          precision={2}
          prefix={<Banknote size={24} style={{ marginRight: 8 }} />} 
          suffix="₽"
          valueStyle={{ color: balance >= 0 ? '#3f8600' : '#cf1322', fontSize: '28px' }}
        />
      </Card>
      
      <Divider orientation="left">Детализация</Divider>

      <Row gutter={16}>
        <Col span={12}>
          <Card size="small">
            <Statistic 
              title="Всего доходов" 
              value={income} 
              prefix={<ArrowUpCircle size={16} color="#52c41a" />} 
              suffix="₽" 
              valueStyle={{ color: '#52c41a', fontSize: '16px' }}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card size="small">
            <Statistic 
              title="Всего расходов" 
              value={expense} 
              prefix={<ArrowDownCircle size={16} color="#ff4d4f" />} 
              suffix="₽" 
              valueStyle={{ color: '#ff4d4f', fontSize: '16px' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default FinanceSummary;