# 绘梦工坊 - AI绘本共创平台

基于 Kawaii Minimal 设计风格的 AI 绘本创作平台。

## 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **路由**: React Router v6
- **图标**: Lucide React

## 项目结构

src/
├── assets/ # 静态资源
├── components/ # 组件
│ ├── ui/ # 基础 UI 组件
│ ├── layout/ # 布局组件
│ └── features/ # 功能组件
├── hooks/ # 自定义 Hooks
├── pages/ # 页面组件
├── stores/ # Zustand 状态管理
├── styles/ # 全局样式
├── types/ # TypeScript 类型定义
└── utils/ # 工具函数


## 开始使用

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```