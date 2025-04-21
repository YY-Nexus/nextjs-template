// app/components/page.tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function ComponentsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8">组件展示</h1>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-semibold mb-4">按钮 (Button)</h2>
          <div className="flex flex-wrap gap-4">
            <Button>默认按钮</Button>
            <Button variant="primary">主要按钮</Button>
            <Button variant="secondary">次要按钮</Button>
            <Button variant="outline">轮廓按钮</Button>
            <Button variant="ghost">幽灵按钮</Button>
            <Button variant="link">链接按钮</Button>
            <Button variant="destructive">危险按钮</Button>
          </div>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button size="sm">小按钮</Button>
            <Button size="md">中按钮</Button>
            <Button size="lg">大按钮</Button>
            <Button isLoading>加载中</Button>
            <Button disabled>禁用按钮</Button>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">卡片 (Card)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>卡片标题</CardTitle>
                <CardDescription>卡片描述信息</CardDescription>
              </CardHeader>
              <CardContent>
                <p>卡片内容区域，可以放置任何内容。</p>
              </CardContent>
              <CardFooter>
                <Button>操作按钮</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>带图片的卡片</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-muted rounded-md mb-4"></div>
                <p>卡片内容区域，可以放置任何内容。</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="ghost">取消</Button>
                <Button>确认</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">输入框 (Input)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Input placeholder="基本输入框" />
              <Input placeholder="禁用状态" disabled />
              <Input placeholder="只读状态" readOnly />
              <Input type="password" placeholder="密码输入框" />
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">带标签的输入框</label>
                <Input placeholder="请输入内容" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">带错误提示的输入框</label>
                <Input placeholder="请输入内容" className="border-destructive" />
                <p className="text-destructive text-sm mt-1">请输入有效内容</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">带图标的输入框</label>
                <div className="relative">
                  <Input placeholder="搜索内容" className="pl-9" />
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
