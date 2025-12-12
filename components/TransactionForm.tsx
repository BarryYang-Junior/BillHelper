import React, { useState } from 'react';
import { Transaction, TransactionType } from '../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants';
import Input from './Input';
import Button from './Button';
import { ChevronLeft } from 'lucide-react';

interface TransactionFormProps {
  userId: string;
  onSave: (tx: Omit<Transaction, 'id' | 'timestamp'>) => void;
  onCancel: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ userId, onSave, onCancel }) => {
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const categories = type === TransactionType.EXPENSE ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category || !date) return;

    onSave({
      userId,
      amount: parseFloat(amount),
      type,
      category,
      note,
      date
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 flex items-center border-b border-gray-100 sticky top-0 bg-white z-10">
        <button onClick={onCancel} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="ml-2 text-lg font-bold">记一笔</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 max-w-lg mx-auto w-full">
        {/* Type Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setType(TransactionType.EXPENSE); setCategory(''); }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              type === TransactionType.EXPENSE 
                ? 'bg-white text-red-500 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            支出
          </button>
          <button
            type="button"
            onClick={() => { setType(TransactionType.INCOME); setCategory(''); }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              type === TransactionType.INCOME 
                ? 'bg-white text-green-500 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            收入
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">金额</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">¥</span>
              <input
                type="number"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-3 text-2xl font-bold border-b-2 border-gray-200 focus:border-primary focus:outline-none bg-white text-gray-900"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
            <div className="grid grid-cols-4 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-1 text-sm rounded-lg border transition-colors ${
                    category === cat
                      ? 'border-primary bg-indigo-50 text-primary font-medium'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {!category && <p className="text-xs text-red-500 mt-1">请选择分类</p>}
          </div>

          <Input
            label="日期"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">备注 (选填)</label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-900"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="这笔钱花在哪里了？"
            />
          </div>

          <div className="pt-4">
            <Button type="submit" fullWidth size="lg">保存</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;