import React from 'react';
import { Radio } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from './financeSlice';
import { Filter } from 'lucide-react';

const FinanceFilters = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector(state => state.finance.filter);

  return (
    <div style={{ marginBottom: 15, display: 'flex', alignItems: 'center', gap: '10px' }}>
      <Filter size={18} color="#8c8c8c" />
      <Radio.Group 
        value={currentFilter} 
        onChange={(e) => dispatch(setFilter(e.target.value))}
        buttonStyle="solid"
      >
        <Radio.Button value="All">Все</Radio.Button>
        <Radio.Button value="Доход">Доходы</Radio.Button>
        <Radio.Button value="Траты">Расходы</Radio.Button>
      </Radio.Group>
    </div>
  );
};

export default FinanceFilters;