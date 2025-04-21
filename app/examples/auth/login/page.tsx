// app/examples/auth/login/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginFormSchema, LoginFormValues } from '@/lib/validations/form';
import { useAuth } from '@/lib/auth/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormField, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  const { login, user, loading, error: authError } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  // 如果用户已登录，重定向到首页或之前尝试访问的页面
  useEffect(() => {
    if (user) {
      const redirectPath = sessionStorage.getItem('redirectAfterLogin') || '/examples/auth/profile';
      sessionStorage.removeItem('redirectAfterLogin');
      router.push(redirectPath);
    }
  }, [user, router]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setError(null);
      await login(data.email, data.password);
    } catch (e) {
      setError(e instanceof Error ? e.message : '登录失败');
    }
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">登录</CardTitle>
          <CardDescription>
            输入您的邮箱和密码登录账户
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form onSubmit={handleSubmit(onSubmit)}>
            {(error || authError) && (
              <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4">
                {error || authError}
              </div>
            )}
            
            <FormField
              name="email"
              label="电子邮箱"
              error={errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                {...register('email')}
                className={errors.email ? "border-destructive" : ""}
                defaultValue="test@example.com" // 为了演示方便
              />
            </FormField>
            
            <FormField
              name="password"
              label="密码"
              error={errors.password?.message}
            >
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register('password')}
                className={errors.password ? "border-destructive" : ""}
                defaultValue="password123" // 为了演示方便
              />
            </FormField>
            
            <div className="flex items-center space-x-2 mt-4">
              <input
                type="checkbox"
                id="rememberMe"
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                {...register('rememberMe')}
              />
              <label htmlFor="rememberMe" className="text-sm text-muted-foreground">
                记住我
              </label>
            </div>
            
            <Button 
              type="submit" 
              className="w-full mt-4" 
              isLoading={loading}
            >
              登录
            </Button>
            
            <div className="mt-4 text-center text-sm text-muted-foreground">
              <p>演示账号: test@example.com</p>
              <p>演示密码: password123</p>
            </div>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-sm text-center text-muted-foreground">
            <a href="#" className="hover:text-primary underline underline-offset-4">
              忘记密码?
            </a>
          </div>
          <div className="text-sm text-center text-muted-foreground">
            还没有账户?{' '}
            <a href="/examples/auth/register" className="hover:text-primary underline underline-offset-4">
              注册
            </a>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
