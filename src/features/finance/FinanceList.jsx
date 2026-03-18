import React from 'react';
import { List, Button, Tag, Typography } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTransaction } from './financeSlice';
import { Trash2, Wallet } from 'lucide-react';

const FinanceList = () => {
  const { items, filter } = useSelector((state) => state.finance);
  const dispatch = useDispatch();

  const filteredItems = filter === 'All' 
    ? items 
    : items.filter(i => i.category === filter);

  return (
    <List
      header={<div><b>История операций</b></div>}
      bordered
      dataSource={filteredItems}
      renderItem={(item) => (
        <List.Item
          actions={[
            <Button type="text" danger onClick={() => dispatch(deleteTransaction(item.id))}>
              <Trash2 size={18} />
            </Button>
          ]}
        >
          <List.Item.Meta
            avatar={<Wallet size={20} color={item.category === 'Доход' ? '#52c41a' : '#ff4d4f'} />}
            title={item.name}
            description={item.date}
          />
          <Typography.Text strong>
            {item.category === 'Доход' ? '+' : '-'}{item.amount} ₽
          </Typography.Text>
        </List.Item>
      )}
    />
  );
};

export default FinanceList;