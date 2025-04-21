// app/components/page.tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ModalDemo } from '@/components/ui/modal';
import { Dropdown, DropdownItem, DropdownSeparator } from '@/components/ui/dropdown';

export default function ComponentsPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold mb-4">组件文档</h1>
        <p className="text-muted-foreground mb-8">
          这个页面展示了模板项目中包含的UI组件及其用法。
        </p>
      </div>

      <section id="buttons" className="space-y-4">
        <h2 className="text-2xl font-semibold">按钮 (Button)</h2>
        <Card>
          <CardHeader>
            <CardTitle>基本用法</CardTitle>
            <CardDescription>按钮组件支持多种变体和尺寸。</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 mb-4">
              <Button>默认按钮</Button>
              <Button variant="primary">主要按钮</Button>
              <Button variant="secondary">次要按钮</Button>
              <Button variant="outline">轮廓按钮</Button>
              <Button variant="ghost">幽灵按钮</Button>
              <Button variant="link">链接按钮</Button>
              <Button variant="destructive">危险按钮</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="sm">小按钮</Button>
              <Button size="md">中按钮</Button>
              <Button size="lg">大按钮</Button>
              <Button isLoading>加载中</Button>
              <Button disabled>禁用按钮</Button>
            </div>
          </CardContent>
          <CardFooter>
            <pre className="bg-muted p-4 rounded-md w-full overflow-x-auto">
              <code>{`<Button>默认按钮</Button>
<Button variant="primary">主要按钮</Button>
<Button variant="secondary">次要按钮</Button>
<Button variant="outline">轮廓按钮</Button>
<Button variant="ghost">幽灵按钮</Button>
<Button variant="link">链接按钮</Button>
<Button variant="destructive">危险按钮</Button>

<Button size="sm">小按钮</Button>
<Button size="md">中按钮</Button>
<Button size="lg">大按钮</Button>
<Button isLoading>加载中</Button>
<Button disabled>禁用按钮</Button>`}</code>
            </pre>
          </CardFooter>
        </Card>
      </section>

      <section id="cards" className="space-y-4">
        <h2 className="text-2xl font-semibold">卡片 (Card)</h2>
        <Card>
          <CardHeader>
            <CardTitle>基本用法</CardTitle>
            <CardDescription>卡片组件用于展示内容块。</CardDescription>
          </CardHeader>
          <CardContent>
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
          </CardContent>
          <CardFooter>
            <pre className="bg-muted p-4 rounded-md w-full overflow-x-auto">
              <code>{`<Card>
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
</Card>`}</code>
            </pre>
          </CardFooter>
        </Card>
      </section>

      <section id="inputs" className="space-y-4">
        <h2 className="text-2xl font-semibold">输入框 (Input)</h2>
        <Card>
          <CardHeader>
            <CardTitle>基本用法</CardTitle>
            <CardDescription>输入框组件用于收集用户输入。</CardDescription>
          </CardHeader>
          <CardContent>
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
          </CardContent>
          <CardFooter>
            <pre className="bg-muted p-4 rounded-md w-full overflow-x-auto">
              <code>{`<Input placeholder="基本输入框" />
<Input placeholder="禁用状态" disabled />
<Input placeholder="只读状态" readOnly />
<Input type="password" placeholder="密码输入框" />

<div>
  <label className="block text-sm font-medium mb-1">带标签的输入框</label>
  <Input placeholder="请输入内容" />
</div>`}</code>
            </pre>
          </CardFooter>
        </Card>
      </section>

      <section id="dropdowns" className="space-y-4">
        <h2 className="text-2xl font-semibold">下拉菜单 (Dropdown)</h2>
        <Card>
          <CardHeader>
            <CardTitle>基本用法</CardTitle>
            <CardDescription>下拉菜单组件用于显示选项列表。</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Dropdown
                trigger={<Button>点击打开</Button>}
                align="left"
              >
                <DropdownItem>选项 1</DropdownItem>
                <DropdownItem>选项 2</DropdownItem>
                <DropdownSeparator />
                <DropdownItem>选项 3</DropdownItem>
                <DropdownItem disabled>禁用选项</DropdownItem>
              </Dropdown>

              <Dropdown
                trigger={<Button variant="outline">右对齐</Button>}
                align="right"
              >
                <DropdownItem>选项 1</DropdownItem>
                <DropdownItem>选项 2</DropdownItem>
                <DropdownSeparator />
                <DropdownItem>选项 3</DropdownItem>
              </Dropdown>
            </div>
          </CardContent>
          <CardFooter>
            <pre className="bg-muted p-4 rounded-md w-full overflow-x-auto">
              <code>{`<Dropdown
  trigger={<Button>点击打开</Button>}
  align="left"
>
  <DropdownItem>选项 1</DropdownItem>
  <DropdownItem>选项 2</DropdownItem>
  <DropdownSeparator />
  <DropdownItem>选项 3</DropdownItem>
  <DropdownItem disabled>禁用选项</DropdownItem>
</Dropdown>`}</code>
            </pre>
          </CardFooter>
        </Card>
      </section>

      <section id="modals" className="space-y-4">
        <h2 className="text-2xl font-semibold">模态框 (Modal)</h2>
        <Card>
          <CardHeader>
            <CardTitle>基本用法</CardTitle>
            <CardDescription>模态框组件用于显示需要用户注意的内容。</CardDescription>
          </CardHeader>
          <CardContent>
            <ModalDemo />
          </CardContent>
          <CardFooter>
            <pre className="bg-muted p-4 rounded-md w-full overflow-x-auto">
              <code>{`const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>打开模态框</Button>
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="模态框示例"
  footer={
    <div className="flex justify-end gap-2">
      <Button variant="outline" onClick={() => setIsOpen(false)}>
        取消
      </Button>
      <Button onClick={() => setIsOpen(false)}>确认</Button>
    </div>
  }
>
  <p>这是一个模态框示例内容。您可以在这里放置任何内容。</p>
</Modal>`}</code>
            </pre>
          </CardFooter>
        </Card>
      </section>
    </div>
  );
}
