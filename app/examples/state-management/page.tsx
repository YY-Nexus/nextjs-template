// app/examples/state-management/page.tsx
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function StateManagementExamplesPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">状态管理示例</h1>
      <p className="text-muted-foreground mb-8">
        这个页面展示了如何在Next.js应用中使用Zustand进行状态管理。
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>计数器示例</CardTitle>
            <CardDescription>
              使用Zustand管理计数器状态
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              这个示例展示了如何使用Zustand创建一个简单的计数器状态，
              包括增加、减少和重置功能。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/state-management/counter" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>待办事项示例</CardTitle>
            <CardDescription>
              使用Zustand管理待办事项状态
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              这个示例展示了如何使用Zustand创建一个更复杂的待办事项应用，
              包括添加、切换、删除和清除已完成项目的功能。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/state-management/todo" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
      
      <div className="mt-8 p-4 bg-muted rounded-md">
        <h2 className="text-lg font-semibold mb-2">Zustand特点</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>简单易用</strong> - 简洁的API，无需样板代码
          </li>
          <li>
            <strong>轻量级</strong> - 体积小，性能好
          </li>
          <li>
            <strong>中间件支持</strong> - 支持持久化、状态合并等中间件
          </li>
          <li>
            <strong>TypeScript友好</strong> - 完TypeScript友好</strong> - 完全支持TypeScript，提供良好的类型推断
          </li>
          <li>
            <strong>不依赖Provider</strong> - 不需要在应用顶层包裹Provider组件
          </li>
        </ul>
      </div>
    </div>
  );
}
