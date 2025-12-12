export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export interface User {
  id: string;
  username: string;
  passwordHash: string; // In a real app, never store plain text, even in local storage used mocked hash
  createdAt: number;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: string; // ISO Date string YYYY-MM-DD
  timestamp: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export type ViewState = 'DASHBOARD' | 'ADD_TRANSACTION' | 'HISTORY' | 'LOGIN' | 'REGISTER';
