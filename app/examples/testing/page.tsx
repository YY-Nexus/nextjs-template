// app/examples/testing/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TestingExamplesPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">单元测试示例</h1>
      <p className="text-muted-foreground mb-8">
        这个页面展示了如何在Next.js应用中使用Jest和React Testing Library进行单元测试。
      </p>
      
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>设置Jest和React Testing Library</CardTitle>
            <CardDescription>
              配置Next.js项目以支持单元测试
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p>
                要在Next.js项目中设置Jest和React Testing Library，需要安装以下依赖：
              </p>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                <code>npm install --save-dev jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom @types/jest</code>
              </pre>
              
              <p>
                然后创建Jest配置文件：
              </p>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                <code>{`// jest.config.js
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/.next/'],
};

module.exports = createJestConfig(customJestConfig);`}</code>
              </pre>
              
              <p>
                创建Jest设置文件：
              </p>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                <code>{`// jest.setup.js
import '@testing-library/jest-dom';`}</code>
              </pre>
              
              <p>
                在package.json中添加测试脚本：
              </p>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                <code>{`"scripts": {
  "test": "jest",
  "test:watch": "jest --watch"
}`}</code>
              </pre>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>组件测试示例</CardTitle>
            <CardDescription>
              使用React Testing Library测试React组件
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p>
                以下是Button组件的测试示例：
              </p>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                <code>{`// __tests__/components/button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Button组件', () => {
  it('渲染按钮文本', () => {
    render(<Button>测试按钮</Button>);
    expect(screen.getByText('测试按钮')).toBeInTheDocument();
  });

  it('点击时调用onClick处理函数', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>点击我</Button>);
    fireEvent.click(screen.getByText('点击我'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('禁用状态下不可点击', () => {
    const handleClick = jest.fn();
    render(<Button disabled onClick={handleClick}>禁用按钮</Button>);
    fireEvent.click(screen.getByText('禁用按钮'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('加载状态下显示加载指示器', () => {
    render(<Button isLoading>加载中</Button>);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});`}</code>
              </pre>
              
              <p>
                运行测试的命令：
              </p>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                <code>npm test</code>
              </pre>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>测试最佳实践</CardTitle>
            <CardDescription>
              编写高质量测试的建议
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>测试行为而非实现</strong> - 关注组件的行为和用户交互，而不是内部实现细节
              </li>
              <li>
                <strong>使用用户视角</strong> - 使用screen.getByRole、getByText等方法，模拟用户如何与组件交互
              </li>
              <li>
                <strong>避免过度测试</strong> - 不需要测试库组件或框架功能，专注于自己的业务逻辑
              </li>
              <li>
                <strong>使用测试文件夹结构</strong> - 将测试文件组织在__tests__文件夹中，或者与组件放在一起
              </li>
              <li>
                <strong>使用测试覆盖率工具</strong> - 使用Jest的--coverage选项检查测试覆盖率
              </li>
              <li>
                <strong>模拟外部依赖</strong> - 使用Jest的mock功能模拟API调用和外部服务
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
