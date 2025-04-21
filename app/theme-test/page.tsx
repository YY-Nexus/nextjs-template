// app/theme-test/page.tsx
'use client';

import { useTheme } from '@/components/theme-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function ThemeTestPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">主题测试页面</h1>
      
      <div className="flex flex-wrap gap-4">
        <Button
          variant={theme === 'light' ? 'primary' : 'outline'}
          onClick={() => setTheme('light')}
        >
          亮色模式
        </Button>
        <Button
          variant={theme === 'dark' ? 'primary' : 'outline'}
          onClick={() => setTheme('dark')}
        >
          暗色模式
        </Button>
        <Button
          variant="secondary"
          onClick={() => setTheme('system')}
        >
          跟随系统
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>当前主题</CardTitle>
            <CardDescription>显示当前激活的主题</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">
              {theme === 'light' && '亮色模式'}
              {theme === 'dark' && '暗色模式'}
              {theme === 'system' && '跟随系统'}
            </p>
          </CardContent>
          <CardFooter>
            <p className="text-sm text-muted-foreground">
              主题存储在localStorage中，键名为"theme"
            </p>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>主题颜色示例</CardTitle>
            <CardDescription>展示不同主题下的颜色变化</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-4 rounded bg-primary text-primary-foreground">主色</div>
              <div className="p-4 rounded bg-secondary text-secondary-foreground">次色</div>
              <div className="p-4 rounded bg-accent text-accent-foreground">强调色</div>
              <div className="p-4 rounded bg-muted text-muted-foreground">柔和色</div>
              <div className="p-4 rounded bg-destructive text-destructive-foreground">危险色</div>
              <div className="p-4 rounded border border-border">边框色</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
