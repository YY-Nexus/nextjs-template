// components/auth/protected-route.tsx
'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth/auth-context';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      // 将当前路径存储在会话存储中，以便登录后重定向回来
      sessionStorage.setItem('redirectAfterLogin', pathname);
      router.push('/examples/auth/login');
    }
  }, [user, loading, router, pathname]);

  // 显示加载状态
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // 如果用户已登录，显示子组件
  return user ? <>{children}</> : null;
}
