// app/page.tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container py-12">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Next.js 模板项目</h1>
        <p className="text-xl text-muted-foreground max-w-[600px]">
          一个功能完善的Next.js模板项目，包含主题切换、组件库等功能
        </p>
        <div className="flex gap-4">
          <Button asChild>
            <Link href="/components">查看组件</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/examples">查看示例</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>主题切换</CardTitle>
            <CardDescription>支持亮色/暗色模式切换</CardDescription>
          </CardHeader>
          <CardContent>
            <p>内置主题切换功能，支持亮色/暗色模式，并能够记住用户的偏好设置。</p>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/examples">了解更多</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>组件库</CardTitle>
            <CardDescription>内置常用UI组件</CardDescription>
          </CardHeader>
          <CardContent>
            <p>提供按钮、卡片、输入框等常用UI组件，使用Tailwind CSS构建，支持自定义样式。</p>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/components">查看组件</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>文件结构</CardTitle>
            <CardDescription>清晰的项目结构</CardDescription>
          </CardHeader>
          <CardContent>
            <p>采用清晰的文件结构，便于扩展和维护，包含组件、工具函数、类型定义等。</p>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" size="sm" asChild>
              <Link href="https://github.com/yourusername/nextjs-template" target="_blank">
                查看源码
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
