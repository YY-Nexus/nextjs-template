### G-Nexus AI

基于Next.js的智能AI解决方案平台。

## 特性

- 📦 Next.js 15 App Router
- 🔒 TypeScript支持
- 🎨 Tailwind CSS集成
- 🧩 预构建UI组件
- 🛠️ 实用工具函数
- 📱 响应式布局
- 🤖 AI功能集成


## 目录结构

```plaintext
g-nexus-ai/
├── app/                  # 应用路由
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 首页
├── components/           # 组件
│   ├── ui/               # UI组件
│   │   └── button.tsx    # 按钮组件
│   └── layouts/          # 布局组件
│       └── main-layout.tsx # 主布局组件
├── lib/                  # 工具函数
│   ├── utils/            # 通用工具
│   │   └── index.ts      # 工具函数集合
│   └── hooks/            # 自定义Hooks
│       └── index.ts      # Hooks集合
├── public/               # 静态资源
├── styles/               # 样式文件
│   └── globals.css       # 全局样式
└── types/                # 类型定义
    └── index.ts          # 通用类型
```

## 开始使用

```shellscript
# 克隆仓库
git clone https://github.com/YY-Nexus/g-nexus-ai.git

# 进入项目目录
cd g-nexus-ai

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run start` - 启动生产服务器
- `npm run lint` - 运行ESLint检查


## 技术栈

### 前端框架

- **Next.js 15** - React框架，支持服务器端渲染和静态站点生成
- **React 18** - 用户界面库
- **TypeScript** - JavaScript的超集，添加静态类型


### 样式和UI

- **Tailwind CSS 4** - 实用优先的CSS框架
- **自定义UI组件** - 基于Tailwind构建的可复用组件


### 工具和库

- **clsx** - 用于有条件地连接类名
- **tailwind-merge** - 智能合并Tailwind类名，避免冲突


## 主要功能

### 组件库

项目包含多个预构建的UI组件，如按钮、卡片等，可以轻松扩展和自定义。

### 工具函数

提供了一系列实用工具函数：

- 类名合并工具
- 日期格式化
- 防抖和节流函数


### 自定义Hooks

包含多个自定义React Hooks：

- `useLocalStorage` - 使用localStorage的Hook
- `useOnClickOutside` - 检测点击元素外部的Hook
- `useMediaQuery` - 媒体查询Hook


## 自定义和扩展

### 添加新组件

参考`components/ui/button.tsx`的格式创建新组件。

### 修改主题

在`styles/globals.css`和`tailwind.config.ts`中自定义颜色和主题设置。

### 添加新页面

在`app`目录下创建新的目录和`page.tsx`文件。

## 部署

项目可以轻松部署到Vercel或其他支持Next.js的平台：

```shellscript
# 构建生产版本
npm run build

# 启动生产服务器
npm run start
```

## 贡献指南

欢迎贡献代码、报告问题或提出新功能建议。请遵循以下步骤：

1. Fork仓库
2. 创建您的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交您的更改 (`git commit -m '添加一些很棒的特性'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启一个Pull Request


## 常见问题

### 安装依赖时遇到问题

确保您使用的是Node.js 18或更高版本：

```shellscript
node -v
```

### 样式不正确

如果您使用的是Tailwind CSS v4，确保您的`globals.css`使用了正确的语法：

```css
@import "tailwindcss/preflight";
@tailwind utilities;
```

## 版本历史

- **0.1.0** - 初始版本，基本功能和组件


## 未来计划

- 添加更多UI组件
- 集成更多AI功能
- 添加认证系统
- 优化性能和可访问性


## 许可证

本项目采用MIT许可证 - 查看[LICENSE](LICENSE)文件了解详情

## 联系方式

言语智能科技 - [GitHub](https://github.com/YY-Nexus)

项目链接: [https://github.com/YY-Nexus/g-nexus-ai](https://github.com/YY-Nexus/g-nexus-ai)
