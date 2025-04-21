// app/api/posts/route.ts
import { NextResponse } from 'next/server';

// 模拟数据
const posts = [
  {
    id: 1,
    title: '使用Next.js构建现代Web应用',
    excerpt: 'Next.js是一个React框架，它使构建高性能、SEO友好的Web应用变得简单。',
    content: '这是一篇关于Next.js的详细文章...',
    author: '张三',
    date: '2023-05-15',
  },
  {
    id: 2,
    title: 'React Server Components简介',
    excerpt: 'React Server Components是React的一个新特性，它允许组件在服务器上渲染。',
    content: '这是一篇关于React Server Components的详细文章...',
    author: '李四',
    date: '2023-06-20',
  },
  {
    id: 3,
    title: 'Tailwind CSS使用指南',
    excerpt: 'Tailwind CSS是一个功能类优先的CSS框架，它使构建自定义设计变得简单。',
    content: '这是一篇关于Tailwind CSS的详细文章...',
    author: '王五',
    date: '2023-07-10',
  },
  {
    id: 4,
    title: 'TypeScript与React的最佳实践',
    excerpt: 'TypeScript可以帮助您编写更健壮的React代码，减少运行时错误。',
    content: '这是一篇关于TypeScript与React的详细文章...',
    author: '赵六',
    date: '2023-08-05',
  },
];

export async function GET(request: Request) {
  // 模拟延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 获取URL参数
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (id) {
    const post = posts.find(p => p.id === parseInt(id));
    if (!post) {
      return NextResponse.json({ error: '文章不存在' }, { status: 404 });
    }
    return NextResponse.json(post);
  }
  
  return NextResponse.json(posts);
}
