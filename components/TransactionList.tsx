import React from 'react';
import { Transaction, TransactionType } from '../types';
import { Trash2, Coffee, ShoppingBag, Home, Zap, Heart, Book, Briefcase, DollarSign, Tag } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const getCategoryIcon = (category: string) => {
  // Simple icon mapping
  switch (category) {
    case '餐饮': return <Coffee className="w-5 h-5" />;
    case '购物': return <ShoppingBag className="w-5 h-5" />;
    case '居住': return <Home className="w-5 h-5" />;
    case '交通': return <Zap className="w-5 h-5" />;
    case '医疗': return <Heart className="w-5 h-5" />;
    case '教育': return <Book className="w-5 h-5" />;
    case '工资': return <Briefcase className="w-5 h-5" />;
    case '奖金': return <DollarSign className="w-5 h-5" />;
    default: return <Tag className="w-5 h-5" />;
  }
};

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <div className="bg-gray-100 p-4 rounded-full mb-3">
          <Tag className="w-8 h-8" />
        </div>
        <p>暂无账单记录</p>
      </div>
    );
  }

  // Group by date
  const grouped = transactions.reduce((acc, tx) => {
    const date = tx.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(tx);
    return acc;
  }, {} as Record<string, Transaction[]>);

  const sortedDates = Object.keys(grouped).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  return (
    <div className="space-y-6 pb-20">
      {sortedDates.map(date => (
        <div key={date}>
          <h3 className="text-xs font-medium text-gray-500 mb-2 pl-1 sticky top-0 bg-background/95 backdrop-blur py-2 z-0">
            {date}
          </h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {grouped[date].map((tx, index) => (
              <div 
                key={tx.id} 
                className={`flex items-center p-4 hover:bg-gray-50 transition-colors group ${
                  index !== grouped[date].length - 1 ? 'border-b border-gray-50' : ''
                }`}
              >
                {/* Icon */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 shrink-0 ${
                  tx.type === TransactionType.INCOME ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                  {getCategoryIcon(tx.category)}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-medium text-gray-900 truncate">{tx.category}</span>
                    <span className={`font-bold tabular-nums ${
                      tx.type === TransactionType.INCOME ? 'text-green-600' : 'text-gray-900'
                    }`}>
                      {tx.type === TransactionType.INCOME ? '+' : '-'}{tx.amount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span className="truncate pr-2">{tx.note || '无备注'}</span>
                    <button 
                      onClick={() => {
                        if(window.confirm('确定要删除这条记录吗？')) onDelete(tx.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-600 transition-opacity"
                      aria-label="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
