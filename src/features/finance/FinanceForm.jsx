import React from 'react';
import { Form, Input, InputNumber, Button, Select, Card } from 'antd';
import { useDispatch } from 'react-redux';
import { addTransaction } from './financeSlice';
import { PlusCircle } from 'lucide-react';

const FinanceForm = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();

  const onFinish = (values) => {
    dispatch(addTransaction({ ...values, id: Date.now(), date: new Date().toLocaleDateString() }));
    form.resetFields();
  };

  return (
    <Card title="Добавить операцию" style={{ marginBottom: 20 }}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="name" label="Название" rules={[{ required: true }]}>
          <Input placeholder="Например, Кофе" />
        </Form.Item>
        <Form.Item name="amount" label="Сумма" rules={[{ required: true }]}>
          <InputNumber style={{ width: '100%' }} prefix="₽" />
        </Form.Item>
        <Form.Item name="category" label="Категория" initialValue="Траты">
        
        <Select placeholder="Выберите категорию">
            <Select.OptGroup label="Поступления">
            <Select.Option value="Доход">Зарплата / Фриланс</Select.Option>
            </Select.OptGroup>
            <Select.OptGroup label="Выплаты">
            <Select.Option value="Траты">Покупки / Траты</Select.Option>
        </Select.OptGroup>
        </Select>
        </Form.Item>
        <Button type="primary" htmlType="submit" icon={<PlusCircle size={16} />} block>
          Добавить
        </Button>
      </Form>
    </Card>
  );
};

export default FinanceForm;