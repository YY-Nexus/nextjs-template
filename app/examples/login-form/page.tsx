// app/examples/login-form/page.tsx
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginFormSchema, LoginFormValues } from '@/lib/validations/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormField, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginFormPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  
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

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    setLoginError(null);
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 模拟登录逻辑 - 这里我们假设特定邮箱会失败
    if (data.email === 'error@example.com') {
      setLoginError('邮箱或密码不正确');
      setIsSubmitting(false);
      return;
    }
    
    console.log('登录数据:', data);
    setIsSubmitting(false);
    
    // 模拟成功登录后的重定向
    alert('登录成功！将重定向到首页');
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
            {loginError && (
              <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4">
                {loginError}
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
              isLoading={isSubmitting}
            >
              登录
            </Button>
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
            <a href="/examples/register-form" className="hover:text-primary underline underline-offset-4">
              注册
            </a>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
