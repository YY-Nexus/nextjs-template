// app/examples/data-fetching/client/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ClientDataFetchingPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const res = await fetch('/api/posts');
      
      if (!res.ok) {
        throw new Error('获取数据失败');
      }
      
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '发生未知错误');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPosts();
  }, []);
  
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">客户端组件数据获取</h1>
      <p className="text-muted-foreground mb-8">
        这个页面演示了如何在React客户端组件中获取数据。
        数据在客户端通过API获取，然后在组件中渲染。
      </p>
      
      <div className="mb-6">
        <Button onClick={fetchPosts} disabled={loading}>
          {loading ? '加载中...' : '刷新数据'}
        </Button>
      </div>
      
      {error && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-md mb-6">
          {error}
        </div>
      )}
      
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="h-4 bg-muted rounded w-full mb-2"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
      )}
      
      <div className="mt-8 p-4 bg-muted rounded-md">
        <h2 className="text-lg font-semibold mb-2">代码示例</h2>
        <pre className="text-sm overflow-x-auto p-4 bg-background rounded border">
          {`'use client';

import { useState, useEffect } from 'react';

export default function ClientDataFetchingPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const res = await fetch('/api/posts');
      
      if (!res.ok) {
        throw new Error('获取数据失败');
      }
      
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '发生未知错误');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPosts();
  }, []);
  
  return (
    <div>
      <Button onClick={fetchPosts} disabled={loading}>
        {loading ? '加载中...' : '刷新数据'}
      </Button>
      
      {error && (
        <div className="error">
          {error}
        </div>
      )}
      
      {loading ? (
        <div>加载中...</div>
      ) : (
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
      )}
    </div>
  );
}`}
        </pre>
      </div>
    </div>
  );
}
