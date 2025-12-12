import { User, Transaction, TransactionType } from '../types';
import { STORAGE_KEYS } from '../constants';

/**
 * A "Mock" backend service that runs entirely in the browser using localStorage.
 * This allows the app to function without a real API server.
 */

// --- User Management ---

export const getUsers = (): User[] => {
  const usersJson = localStorage.getItem(STORAGE_KEYS.USERS);
  return usersJson ? JSON.parse(usersJson) : [];
};

export const registerUser = (username: string, password: string): { success: boolean; message?: string; user?: User } => {
  const users = getUsers();
  if (users.find(u => u.username === username)) {
    return { success: false, message: '用户名已存在' };
  }

  const newUser: User = {
    id: crypto.randomUUID(),
    username,
    passwordHash: btoa(password), // Simple encoding for demo. Do not use for real security.
    createdAt: Date.now()
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  return { success: true, user: newUser };
};

export const loginUser = (username: string, password: string): { success: boolean; message?: string; user?: User } => {
  const users = getUsers();
  const user = users.find(u => u.username === username && u.passwordHash === btoa(password));
  
  if (!user) {
    return { success: false, message: '用户名或密码错误' };
  }
  
  return { success: true, user };
};

// --- Transaction Management ---

export const getTransactions = (userId: string): Transaction[] => {
  const allTx = JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS) || '[]');
  // Filter purely by userId to simulate a database query
  return allTx.filter((t: any) => t.userId === userId).sort((a: Transaction, b: Transaction) => b.timestamp - a.timestamp);
};

export const addTransaction = (transaction: Omit<Transaction, 'id' | 'timestamp'>): Transaction => {
  const allTx = JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS) || '[]');
  
  const newTx: Transaction = {
    ...transaction,
    id: crypto.randomUUID(),
    timestamp: Date.now()
  };

  allTx.push(newTx);
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(allTx));
  return newTx;
};

export const deleteTransaction = (transactionId: string): void => {
  let allTx = JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS) || '[]');
  allTx = allTx.filter((t: Transaction) => t.id !== transactionId);
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(allTx));
};
