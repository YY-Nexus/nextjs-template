'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, ContactFormValues } from '@/lib/validations/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormField, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactFormPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('表单数据:', data);
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // 重置表单
    setTimeout(() => {
      reset();
      setSubmitSuccess(false);
    }, 3000);
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>联系我们</CardTitle>
          <CardDescription>
            请填写下面的表单，我们会尽快回复您。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <FormField
              name="name"
              label="姓名"
              error={errors.name?.message}
            >
              <Input
                id="name"
                placeholder="请输入您的姓名"
                {...register('name')}
                className={errors.name ? "border-destructive" : ""}
              />
            </FormField>
            
            <FormField
              name="email"
              label="电子邮箱"
              error={errors.email?.message}
            >
              <Input
                id="email"
                type="email"
                placeholder="请输入您的电子邮箱"
                {...register('email')}
                className={errors.email ? "border-destructive" : ""}
              />
            </FormField>
            
            <FormField
              name="message"
              label="留言"
              error={errors.message?.message}
            >
              <textarea
                id="message"
                placeholder="请输入您的留言"
                {...register('message')}
                className={cn(
                  "w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  errors.message ? "border-destructive" : ""
                )}
              />
            </FormField>
            
            <Button 
              type="submit" 
              className="w-full mt-4" 
              disabled={isSubmitting}
            >
              {isSubmitting ? '提交中...' : '提交'}
            </Button>
            
            {submitSuccess && (
              <FormMessage variant="success" className="text-center mt-4">
                表单提交成功！我们会尽快回复您。
              </FormMessage>
            )}
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

// 辅助函数
function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
