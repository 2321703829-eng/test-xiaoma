import { Github, Search } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a className="flex items-center gap-3 font-semibold" href="#">
          <span className="grid h-9 w-9 place-items-center rounded bg-ink text-paper">
            <Github size={19} aria-hidden="true" />
          </span>
          <span>StackPulse</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-ink/70 md:flex">
          <a className="nav-link" href="#stacks">
            技术栈
          </a>
          <a className="nav-link" href="#templates">
            模板
          </a>
          <a className="nav-link" href="#roadmap">
            路线图
          </a>
        </nav>

        <button className="icon-button" type="button" aria-label="搜索技术栈" title="搜索技术栈">
          <Search size={18} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
