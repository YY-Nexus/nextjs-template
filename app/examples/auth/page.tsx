// app/examples/auth/page.tsx
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AuthExamplesPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">认证示例</h1>
      <p className="text-muted-foreground mb-8">
        这个页面展示了如何在Next.js应用中实现认证功能。
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>登录</CardTitle>
            <CardDescription>
              使用邮箱和密码登录
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              演示如何实现登录功能，包括表单验证、错误处理和登录后重定向。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/auth/login" passHref>
              <Button>登录页面</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>用户资料</CardTitle>
            <CardDescription>
              查看和管理用户资料
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              受保护的页面，只有登录用户才能访问。展示如何实现路由保护和显示用户信息。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/auth/profile" passHref>
              <Button>用户资料</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
      
      <div className="mt-8 p-4 bg-muted rounded-md">
        <h2 className="text-lg font-semibold mb-2">实现说明</h2>
        <p className="mb-4">
          这个示例使用React Context API实现了一个简单的认证系统。在实际项目中，您可能需要使用NextAuth.js或其他认证库。
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>AuthContext</strong> - 提供认证状态和方法
          </li>
          <li>
            <strong>ProtectedRoute</strong> - 保护需要登录才能访问的页面
          </li>
          <li>
            <strong>登录/注册表单</strong> - 使用React Hook Form和Zod进行表单验证
          </li>
          <li>
            <strong>用户会话</strong> - 使用localStorage存储用户会话（实际项目中应使用更安全的方法）
          </li>
        </ul>
      </div>
    </div>
  );
}
