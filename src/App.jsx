import React from 'react';
import { Layout, Typography, Row, Col } from 'antd';
// Импортируем все созданные компоненты
import FinanceForm from './features/finance/FinanceForm';
import FinanceList from './features/finance/FinanceList';
import FinanceSummary from './features/finance/FinanceSummary';
import FinanceFilters from './features/finance/FinanceFilters'; // Не забудьте этот импорт!

const { Header, Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Header style={{ background: '#001529', textAlign: 'center', padding: '10px 0' }}>
        <Typography.Title level={3} style={{ color: 'white', margin: 0 }}>
           Мой Финансовый Трекер
        </Typography.Title>
      </Header>
      
      <Content style={{ padding: '30px 50px' }}>
        <Row gutter={24}>
          {/* Левая колонка: Форма ввода */}
          <Col span={8}>
            <FinanceForm />
          </Col>

          {/* Правая колонка: Итоги, Фильтры и Список */}
          <Col span={16}>
            <FinanceSummary />
            
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <FinanceFilters /> 
              <FinanceList />
            </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
}

export default App;