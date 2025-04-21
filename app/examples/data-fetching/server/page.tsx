// app/examples/data-fetching/server/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// 服务器组件数据获取
async function getPosts() {
  // 在服务器组件中，可以直接使用fetch，不需要API路由
  const res = await fetch('http://localhost:3000/api/posts', { 
    cache: 'no-store' // 相当于 getServerSideProps
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch posts');
  }
  
  return res.json();
}

export default async function ServerDataFetchingPage() {
  // 直接在组件中使用异步函数获取数据
  const posts = await getPosts();
  
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">服务器组件数据获取</h1>
      <p className="text-muted-foreground mb-8">
        这个页面演示了如何在React Server Components中获取数据。
        数据在服务器上获取，然后直接在HTML中渲染，无需客户端JavaScript。
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post: any) => (
          <Card key={post.id}>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
              <CardDescription>
                {post.author} · {post.date}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>{post.excerpt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-muted rounded-md">
        <h2 className="text-lg font-semibold mb-2">代码示例</h2>
        <pre className="text-sm overflow-x-auto p-4 bg-background rounded border">
          {`// 服务器组件数据获取
async function getPosts() {
  const res = await fetch('http://localhost:3000/api/posts', { 
    cache: 'no-store' // 相当于 getServerSideProps
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch posts');
  }
  
  return res.json();
}

export default async function ServerDataFetchingPage() {
  // 直接在组件中使用异步函数获取数据
  const posts = await getPosts();
  
  return (
    <div>
      {posts.map((post) => (
        <Card key={post.id}>
          <CardHeader>
            <CardTitle>{post.title}</CardTitle>
            <CardDescription>
              {post.author} · {post.date}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>{post.excerpt}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}`}
        </pre>
      </div>
    </div>
  );
}
