# StackPulse

StackPulse 是一个面向开发者的技术栈趋势网站，用来展示 GitHub 上常见、热门、适合落地项目的前端与全栈技术组合。

## 技术栈

- React：构建组件化界面
- TypeScript：增强代码可靠性与协作可维护性
- Vite：快速开发与构建
- Tailwind CSS：高效实现现代响应式 UI
- Lucide React：统一的图标系统

## 核心功能

- 技术趋势总览：展示热门技术栈、热度、适用场景和生态成熟度
- 分类筛选：按 Frontend、Backend、Full-stack、Design System、AI Tooling 等方向查看技术
- 项目模板推荐：提供 SaaS、文档站、数据看板、AI 工具等常见建站方案
- 学习路线：用阶段化方式展示从入门到项目落地的技术路径
- 响应式布局：桌面端信息密度高，移动端保持清晰可浏览

## 项目结构

```text
stackpulse/
  index.html
  package.json
  postcss.config.js
  tailwind.config.ts
  tsconfig.json
  tsconfig.node.json
  vite.config.ts
  src/
    App.tsx
    main.tsx
    styles.css
    components/
      AppHeader.tsx
      CategoryTabs.tsx
      HeroDashboard.tsx
      LearningRoadmap.tsx
      ProjectTemplates.tsx
      StackCard.tsx
      StatsStrip.tsx
    data/
      siteData.ts
    types/
      index.ts
```

## 计划扩展

- 接入 GitHub API，按 stars、forks、recent activity 动态更新技术趋势
- 增加技术详情页，展示优缺点、替代方案、典型项目结构
- 增加模板生成器，根据用户选择输出项目脚手架建议
- 增加收藏和对比功能

## 本地运行

```bash
npm install
npm run dev
```
