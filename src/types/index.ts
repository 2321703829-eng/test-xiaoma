import type { LucideIcon } from 'lucide-react';

export type Category = 'All' | 'Frontend' | 'Backend' | 'Full-stack' | 'Design System' | 'AI Tooling';

export type StackItem = {
  name: string;
  category: Exclude<Category, 'All'>;
  score: number;
  summary: string;
  bestFor: string;
  tools: string[];
  signal: string;
  icon: LucideIcon;
  accent: string;
};

export type TemplateItem = {
  name: string;
  description: string;
  stack: string;
  status: string;
  icon: LucideIcon;
};

export type RoadmapStep = {
  title: string;
  focus: string;
  output: string;
};
