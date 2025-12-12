import React, { useState } from 'react';
import { User, ViewState } from '../types';
import { loginUser, registerUser } from '../services/storage';
import Input from './Input';
import Button from './Button';
import { Wallet } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
  initialView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, initialView, onChangeView }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isLogin = initialView === 'LOGIN';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      try {
        if (!username || !password) {
          throw new Error('请填写所有必填项');
        }

        const result = isLogin 
          ? loginUser(username, password)
          : registerUser(username, password);

        if (result.success && result.user) {
          onLogin(result.user);
        } else {
          setError(result.message || '操作失败');
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <Wallet className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isLogin ? '欢迎回来' : '创建账号'}
          </h1>
          <p className="text-gray-500 mt-2">
            {isLogin ? '登录您的SimpleBooks' : '开始记录您的每一笔开支'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Input
            label="用户名"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="请输入用户名"
          />
          <Input
            label="密码"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="请输入密码"
          />
          
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg">
              {error}
            </div>
          )}

          <Button type="submit" fullWidth disabled={loading}>
            {loading ? '处理中...' : (isLogin ? '登录' : '注册')}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {isLogin ? '还没有账号？' : '已有账号？'}
            <button
              onClick={() => {
                setError('');
                setUsername('');
                setPassword('');
                onChangeView(isLogin ? 'REGISTER' : 'LOGIN');
              }}
              className="ml-1 font-medium text-primary hover:text-indigo-500"
            >
              {isLogin ? '立即注册' : '去登录'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
