// __tests__/components/card.test.tsx
import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

describe('Card组件', () => {
  it('渲染Card及其子组件', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>卡片标题</CardTitle>
          <CardDescription>卡片描述</CardDescription>
        </CardHeader>
        <CardContent>卡片内容</CardContent>
        <CardFooter>卡片页脚</CardFooter>
      </Card>
    );

    expect(screen.getByText('卡片标题')).toBeInTheDocument();
    expect(screen.getByText('卡片描述')).toBeInTheDocument();
    expect(screen.getByText('卡片内容')).toBeInTheDocument();
    expect(screen.getByText('卡片页脚')).toBeInTheDocument();
  });

  it('应用自定义类名', () => {
    render(
      <Card className="custom-class">
        <CardContent>测试内容</CardContent>
      </Card>
    );

    expect(screen.getByText('测试内容').closest('.card')).toHaveClass('custom-class');
  });

  it('传递额外的属性', () => {
    render(
      <Card data-testid="test-card">
        <CardContent>测试内容</CardContent>
      </Card>
    );

    expect(screen.getByTestId('test-card')).toBeInTheDocument();
  });
});
