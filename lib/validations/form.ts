// lib/validations/form.ts
import * as z from 'zod';

// 联系表单验证模式
export const contactFormSchema = z.object({
  name: z.string().min(2, { message: '姓名至少需要2个字符' }).max(50, { message: '姓名不能超过50个字符' }),
  email: z.string().email({ message: '请输入有效的电子邮箱地址' }),
  message: z.string().min(10, { message: '留言至少需要10个字符' }).max(500, { message: '留言不能超过500个字符' }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

// 登录表单验证模式
export const loginFormSchema = z.object({
  email: z.string().email({ message: '请输入有效的电子邮箱地址' }),
  password: z.string().min(8, { message: '密码至少需要8个字符' }),
  rememberMe: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;

// 注册表单验证模式
export const registerFormSchema = z.object({
  username: z.string().min(3, { message: '用户名至少需要3个字符' }).max(20, { message: '用户名不能超过20个字符' }),
  email: z.string().email({ message: '请输入有效的电子邮箱地址' }),
  password: z.string().min(8, { message: '密码至少需要8个字符' }),
  confirmPassword: z.string().min(8, { message: '密码至少需要8个字符' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "两次输入的密码不一致",
  path: ["confirmPassword"],
});

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
