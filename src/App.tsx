import { useMemo, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { CategoryTabs } from './components/CategoryTabs';
import { HeroDashboard } from './components/HeroDashboard';
import { LearningRoadmap } from './components/LearningRoadmap';
import { ProjectTemplates } from './components/ProjectTemplates';
import { StackCard } from './components/StackCard';
import { StatsStrip } from './components/StatsStrip';
import { categories, roadmap, stackItems, stats, templates } from './data/siteData';
import type { Category } from './types';

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredStacks = useMemo(() => {
    if (activeCategory === 'All') {
      return stackItems;
    }

    return stackItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <AppHeader />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-10 pt-6 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-14">
        <div className="flex min-w-0 flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-flame">GitHub Popular Stack</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            StackPulse
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink/70 md:text-lg">
            一个面向开发者的技术栈趋势网站，帮助你快速判断该用什么框架、怎样组织项目、以及下一步该扩展哪些能力。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn-primary" href="#stacks">
              查看技术栈
            </a>
            <a className="btn-secondary" href="#templates">
              浏览模板
            </a>
          </div>
        </div>

        <HeroDashboard stacks={stackItems.slice(0, 4)} />
      </section>

      <StatsStrip stats={stats} />

      <section id="stacks" className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker">Stack Radar</p>
            <h2 className="section-title">热门技术栈</h2>
          </div>
          <CategoryTabs
            activeCategory={activeCategory}
            categories={categories}
            onSelect={setActiveCategory}
          />
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredStacks.map((item) => (
            <StackCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <ProjectTemplates templates={templates} />
      <LearningRoadmap steps={roadmap} />
    </main>
  );
}

export default App;
