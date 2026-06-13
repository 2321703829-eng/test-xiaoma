import { ArrowUpRight, Star } from 'lucide-react';
import type { StackItem } from '../types';

type HeroDashboardProps = {
  stacks: StackItem[];
};

export function HeroDashboard({ stacks }: HeroDashboardProps) {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-line bg-white shadow-soft">
      <div className="grid border-b border-line bg-ink px-5 py-4 text-paper sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-sm font-medium text-paper/70">Live board</p>
          <h2 className="mt-1 text-xl font-semibold">技术趋势总览</h2>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded bg-paper/10 px-3 py-2 text-sm sm:mt-0">
          <Star size={16} aria-hidden="true" />
          GitHub signals
        </div>
      </div>

      <div className="grid gap-4 p-5">
        {stacks.map((item, index) => {
          const Icon = item.icon;

          return (
            <article className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded border border-line bg-paper/60 p-4" key={item.name}>
              <span className={`grid h-11 w-11 place-items-center rounded text-white ${item.accent}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-ink/40">0{index + 1}</span>
                  <h3 className="truncate text-sm font-semibold md:text-base">{item.name}</h3>
                </div>
                <p className="mt-1 truncate text-sm text-ink/60">{item.signal}</p>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold">
                {item.score}
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
