// lib/auth/auth-context.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// 用户类型
export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}

// 认证上下文类型
interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

// 创建认证上下文
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 模拟用户数据
const MOCK_USERS: User[] = [
  {
    id: '1',
    name: '测试用户',
    email: 'test@example.com',
    image: 'https://via.placeholder.com/150',
  },
];

// 认证提供者组件
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 检查本地存储中的用户会话
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user', e);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  // 登录函数
  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 模拟验证
      if (password !== 'password123') {
        throw new Error('邮箱或密码不正确');
      }
      
      // 查找用户
      const foundUser = MOCK_USERS.find(u => u.email === email);
      if (!foundUser) {
        throw new Error('用户不存在');
      }
      
      // 设置用户并存储到本地存储
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
    } catch (e) {
      setError(e instanceof Error ? e.message : '登录失败');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  // 注册函数
  const register = async (name: string, email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 检查邮箱是否已存在
      if (MOCK_USERS.some(u => u.email === email)) {
        throw new Error('该邮箱已被注册');
      }
      
      // 创建新用户
      const newUser: User = {
        id: String(MOCK_USERS.length + 1),
        name,
        email,
        image: `https://via.placeholder.com/150?text=${name.charAt(0)}`,
      };
      
      // 在实际应用中，这里会调用API创建用户
      MOCK_USERS.push(newUser);
      
      // 设置用户并存储到本地存储
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
    } catch (e) {
      setError(e instanceof Error ? e.message : '注册失败');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  // 登出函数
  const logout = async () => {
    try {
      setLoading(true);
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 清除用户状态和本地存储
      setUser(null);
      localStorage.removeItem('user');
    } catch (e) {
      console.error('登出失败', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 使用认证上下文的钩子
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth必须在AuthProvider内部使用');
  }
  return context;
}
