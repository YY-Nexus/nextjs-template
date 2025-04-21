// app/examples/data-fetching/page.tsx
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DataFetchingExamplesPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Next.js数据获取示例</h1>
      <p className="text-muted-foreground mb-8">
        Next.js提供了多种数据获取方法，以下是不同方法的示例。
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>服务器组件数据获取</CardTitle>
            <CardDescription>
              在React Server Components中获取数据
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              服务器组件可以直接使用异步/await语法获取数据，数据在服务器上获取，
              然后作为HTML的一部分发送到客户端，无需额外的客户端JavaScript。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/data-fetching/server" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>客户端组件数据获取</CardTitle>
            <CardDescription>
              在React客户端组件中获取数据
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              客户端组件使用useEffect或SWR/React Query等库在客户端获取数据，
              适用于需要频繁更新或用户特定数据的场景。
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/examples/data-fetching/client" passHref>
              <Button>查看示例</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
      
      <div className="mt-8 p-4 bg-muted rounded-md">
        <h2 className="text-lg font-semibold mb-2">Next.js数据获取方法</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>服务器组件</strong> - 直接在组件中使用async/await获取数据
          </li>
          <li>
            <strong>fetch选项</strong> - 使用cache和revalidate控制缓存行为
          </li>
          <li>
            <strong>Route Handlers</strong> - 创建API端点处理数据请求
          </li>
          <li>
            <strong>客户端获取</strong> - 使用useEffect或数据获取库在客户端获取数据
          </li>
        </ul>
      </div>
    </div>
  );
}
