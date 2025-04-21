// app/examples/page.tsx
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ExamplesPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">示例页面</h1>
      <p className="text-muted-foreground mb-8">
        这个页面展示了模板项目中包含的各种示例。
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>表单验证</CardTitle>
            <CardDescription>
              使用React Hook Form和Zod进行表单验证
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              展示如何使用React Hook Form和Zod创建具有验证功能的表单。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/contact-form" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>数据获取</CardTitle>
            <CardDescription>
              使用Next.js的数据获取方法
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              展示如何在服务器组件和客户端组件中获取数据。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/data-fetching" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>认证功能</CardTitle>
            <CardDescription>
              实现用户认证和路由保护
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              展示如何实现登录、注册和保护路由功能。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/auth" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>状态管理</CardTitle>
            <CardDescription>
              使用Zustand进行状态管理
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              展示如何使用Zustand创建和管理全局状态。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/state-management" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>单元测试</CardTitle>
            <CardDescription>
              使用Jest和React Testing Library进行测试
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              展示如何设置和编写组件单元测试。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/testing" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>主题切换</CardTitle>
            <CardDescription>
              实现亮色/暗色主题切换
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              展示如何实现和使用主题切换功能。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/theme-test" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
