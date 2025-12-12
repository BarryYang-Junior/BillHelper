import React, { useMemo, useState } from 'react';
import { Transaction, TransactionType } from '../types';
import TransactionList from './TransactionList';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Plus, List, PieChart as PieChartIcon } from 'lucide-react';
import Button from './Button';

interface DashboardProps {
  transactions: Transaction[];
  onAddClick: () => void;
  onDeleteTransaction: (id: string) => void;
  username: string;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  transactions, 
  onAddClick, 
  onDeleteTransaction, 
  username, 
  onLogout 
}) => {
  const [tab, setTab] = useState<'LIST' | 'CHART'>('LIST');

  // Calculate totals
  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === TransactionType.INCOME) income += t.amount;
      else expense += t.amount;
    });
    return { income, expense, balance: income - expense };
  }, [transactions]);

  // Data for chart
  const chartData = useMemo(() => {
    const dataMap: Record<string, number> = {};
    transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .forEach(t => {
        dataMap[t.category] = (dataMap[t.category] || 0) + t.amount;
      });
    
    return Object.entries(dataMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#6366f1', '#8b5cf6', '#ec4899', '#64748b'];

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto relative shadow-2xl flex flex-col">
      {/* Top Bar */}
      <header className="bg-primary text-white pt-8 pb-16 px-6 rounded-b-[2.5rem] shadow-lg relative z-10">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
              {username.charAt(0).toUpperCase()}
            </div>
            <span className="font-medium opacity-90">{username}</span>
          </div>
          <button onClick={onLogout} className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors">
            退出
          </button>
        </div>

        <div className="text-center">
          <p className="text-indigo-200 text-sm mb-1">总资产</p>
          <h1 className="text-4xl font-bold mb-6">¥{stats.balance.toFixed(2)}</h1>
          
          <div className="flex justify-between max-w-xs mx-auto bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <div className="px-4 border-r border-white/10 w-1/2">
              <p className="text-xs text-indigo-200 mb-1">本月收入</p>
              <p className="font-semibold text-lg">+ {stats.income.toFixed(2)}</p>
            </div>
            <div className="px-4 w-1/2">
              <p className="text-xs text-indigo-200 mb-1">本月支出</p>
              <p className="font-semibold text-lg text-red-200">- {stats.expense.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-4 -mt-8 relative z-20">
        {/* Tab Switcher */}
        <div className="bg-white rounded-xl p-1 shadow-sm flex mb-4">
          <button
            onClick={() => setTab('LIST')}
            className={`flex-1 py-2 flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-all ${
              tab === 'LIST' ? 'bg-gray-100 text-primary' : 'text-gray-500'
            }`}
          >
            <List size={16} /> 账单明细
          </button>
          <button
            onClick={() => setTab('CHART')}
            className={`flex-1 py-2 flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-all ${
              tab === 'CHART' ? 'bg-gray-100 text-primary' : 'text-gray-500'
            }`}
          >
            <PieChartIcon size={16} /> 支出统计
          </button>
        </div>

        {tab === 'LIST' ? (
          <TransactionList transactions={transactions} onDelete={onDeleteTransaction} />
        ) : (
          <div className="bg-white p-6 rounded-xl shadow-sm min-h-[300px]">
             <h3 className="font-bold text-gray-700 mb-4">支出类别占比</h3>
             {chartData.length > 0 ? (
               <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `¥${value}`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 space-y-2">
                    {chartData.map((entry, index) => (
                      <div key={entry.name} className="flex items-center justify-between text-sm">
                         <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                            <span className="text-gray-600">{entry.name}</span>
                         </div>
                         <span className="font-medium">¥{entry.value}</span>
                      </div>
                    ))}
                  </div>
               </div>
             ) : (
               <p className="text-center text-gray-400 mt-10">暂无支出数据</p>
             )}
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 lg:absolute lg:bottom-6 lg:right-6">
        <button
          onClick={onAddClick}
          className="bg-primary text-white p-4 rounded-full shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
