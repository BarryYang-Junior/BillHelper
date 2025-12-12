import React, { useState, useEffect } from 'react';
import { User, Transaction, ViewState } from './types';
import { STORAGE_KEYS } from './constants';
import * as Storage from './services/storage';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>('LOGIN');
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Initialize session
  useEffect(() => {
    const sessionUser = localStorage.getItem(STORAGE_KEYS.CURRENT_SESSION);
    if (sessionUser) {
      const parsedUser = JSON.parse(sessionUser);
      setUser(parsedUser);
      setView('DASHBOARD');
      refreshTransactions(parsedUser.id);
    }
  }, []);

  const refreshTransactions = (userId: string) => {
    const txs = Storage.getTransactions(userId);
    setTransactions(txs);
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, JSON.stringify(loggedInUser));
    refreshTransactions(loggedInUser.id);
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
    setUser(null);
    setTransactions([]);
    setView('LOGIN');
  };

  const handleAddTransaction = (txData: Omit<Transaction, 'id' | 'timestamp'>) => {
    if (!user) return;
    Storage.addTransaction(txData);
    refreshTransactions(user.id);
    setView('DASHBOARD');
  };

  const handleDeleteTransaction = (id: string) => {
    if (!user) return;
    Storage.deleteTransaction(id);
    refreshTransactions(user.id);
  };

  // Render Router
  const renderView = () => {
    switch (view) {
      case 'LOGIN':
      case 'REGISTER':
        return (
          <Auth 
            onLogin={handleLogin} 
            initialView={view} 
            onChangeView={setView} 
          />
        );
      case 'ADD_TRANSACTION':
        return user ? (
          <TransactionForm 
            userId={user.id} 
            onSave={handleAddTransaction} 
            onCancel={() => setView('DASHBOARD')} 
          />
        ) : null;
      case 'DASHBOARD':
      default:
        return user ? (
          <Dashboard
            transactions={transactions}
            onAddClick={() => setView('ADD_TRANSACTION')}
            onDeleteTransaction={handleDeleteTransaction}
            username={user.username}
            onLogout={handleLogout}
          />
        ) : null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {renderView()}
    </div>
  );
};

export default App;
