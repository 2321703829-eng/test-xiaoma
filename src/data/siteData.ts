import {
  Blocks,
  Bot,
  Braces,
  Database,
  FileCode2,
  Gauge,
  Layers3,
  LayoutDashboard,
  Network,
  Palette,
  Rocket,
  ServerCog,
  Sparkles,
} from 'lucide-react';
import type { Category, RoadmapStep, StackItem, TemplateItem } from '../types';

export const categories: Category[] = [
  'All',
  'Frontend',
  'Backend',
  'Full-stack',
  'Design System',
  'AI Tooling',
];

export const stackItems: StackItem[] = [
  {
    name: 'React + TypeScript + Vite',
    category: 'Frontend',
    score: 96,
    summary: '轻量、快、生态成熟，适合大多数现代前端项目起步。',
    bestFor: '交互型网站、管理台、数据看板',
    tools: ['React', 'TypeScript', 'Vite'],
    signal: '高频模板组合',
    icon: Blocks,
    accent: 'bg-marine',
  },
  {
    name: 'Next.js + React Server Components',
    category: 'Full-stack',
    score: 94,
    summary: '兼顾 SEO、服务端渲染、API 路由和全栈部署体验。',
    bestFor: '内容站、SaaS 官网、电商',
    tools: ['Next.js', 'RSC', 'App Router'],
    signal: '全栈 React 主流路线',
    icon: Network,
    accent: 'bg-ink',
  },
  {
    name: 'Tailwind CSS + shadcn/ui',
    category: 'Design System',
    score: 92,
    summary: '以可复制组件和实用类为核心，开发速度快且设计一致。',
    bestFor: '后台系统、工具产品、原型迭代',
    tools: ['Tailwind CSS', 'Radix UI', 'shadcn/ui'],
    signal: '组件生态活跃',
    icon: Palette,
    accent: 'bg-berry',
  },
  {
    name: 'Node.js + Fastify',
    category: 'Backend',
    score: 87,
    summary: '性能表现稳定，插件体系清晰，适合构建 API 服务。',
    bestFor: 'REST API、BFF、Webhook 服务',
    tools: ['Node.js', 'Fastify', 'Zod'],
    signal: 'API 项目常见选择',
    icon: ServerCog,
    accent: 'bg-moss',
  },
  {
    name: 'PostgreSQL + Prisma',
    category: 'Backend',
    score: 89,
    summary: '关系型数据能力扎实，类型安全 ORM 提升协作效率。',
    bestFor: 'SaaS、多租户应用、业务系统',
    tools: ['PostgreSQL', 'Prisma', 'Migrations'],
    signal: '全栈项目高适配',
    icon: Database,
    accent: 'bg-flame',
  },
  {
    name: 'AI SDK + Vector Search',
    category: 'AI Tooling',
    score: 85,
    summary: '将 LLM、检索和结构化输出组合成可落地的 AI 功能。',
    bestFor: 'AI 助手、知识库、智能搜索',
    tools: ['AI SDK', 'Embeddings', 'Vector DB'],
    signal: '增长最快方向之一',
    icon: Bot,
    accent: 'bg-marine',
  },
];

export const templates: TemplateItem[] = [
  {
    name: 'SaaS Starter',
    description: '登录、订阅、团队、仪表盘的基础项目结构。',
    stack: 'Next.js + PostgreSQL + Tailwind',
    status: '适合商业化',
    icon: Rocket,
  },
  {
    name: 'Docs Portal',
    description: '文档、搜索、版本导航和代码示例展示。',
    stack: 'VitePress / Astro + Algolia',
    status: '适合开源项目',
    icon: FileCode2,
  },
  {
    name: 'Analytics Console',
    description: '指标卡、过滤器、表格和趋势图的数据工作台。',
    stack: 'React + TanStack Query + ECharts',
    status: '适合内部工具',
    icon: LayoutDashboard,
  },
  {
    name: 'AI Workspace',
    description: '对话、文件解析、向量检索和自动化任务队列。',
    stack: 'React + AI SDK + Workers',
    status: '适合 AI 产品',
    icon: Sparkles,
  },
];

export const roadmap: RoadmapStep[] = [
  {
    title: '基础搭建',
    focus: 'React、TypeScript、Vite、Tailwind',
    output: '完成响应式首页和组件拆分',
  },
  {
    title: '数据组织',
    focus: '静态数据、筛选状态、类型定义',
    output: '形成可维护的数据驱动页面',
  },
  {
    title: '工程增强',
    focus: '路由、状态管理、表单、请求层',
    output: '扩展为多页面产品网站',
  },
  {
    title: '上线部署',
    focus: '构建优化、SEO、托管平台、监控',
    output: '发布可访问的生产站点',
  },
];

export const stats = [
  { label: '技术方向', value: '6', icon: Layers3 },
  { label: '推荐模板', value: '4', icon: Braces },
  { label: '落地阶段', value: '4', icon: Gauge },
];
