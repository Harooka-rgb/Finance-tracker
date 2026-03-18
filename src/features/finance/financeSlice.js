import { createSlice } from '@reduxjs/toolkit';

// Загрузка данных из localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('finance_data');
    if (serializedState === null) return { items: [], filter: 'All' };
    return JSON.parse(serializedState);
  } catch (err) {
    return { items: [], filter: 'All' };
  }
};

const financeSlice = createSlice({
  name: 'finance',
  initialState: loadState(),
  reducers: {
    addTransaction: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem('finance_data', JSON.stringify(state));
    },
    deleteTransaction: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      localStorage.setItem('finance_data', JSON.stringify(state));
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTransaction, deleteTransaction, setFilter } = financeSlice.actions;
export default financeSlice.reducer;