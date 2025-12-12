import { TransactionType } from './types';

export const EXPENSE_CATEGORIES = [
  '餐饮',
  '交通',
  '购物',
  '娱乐',
  '居住',
  '医疗',
  '教育',
  '其他'
];

export const INCOME_CATEGORIES = [
  '工资',
  '奖金',
  '兼职',
  '投资',
  '红包',
  '其他'
];

export const STORAGE_KEYS = {
  USERS: 'sb_users_v1',
  TRANSACTIONS: 'sb_transactions_v1',
  CURRENT_SESSION: 'sb_session_v1'
};

export const COLORS = {
  income: '#10b981',
  expense: '#ef4444',
  primary: '#4f46e5'
};
