import { ArrowRight } from 'lucide-react';
import type { StackItem } from '../types';

type StackCardProps = {
  item: StackItem;
};

export function StackCard({ item }: StackCardProps) {
  const Icon = item.icon;

  return (
    <article className="flex min-h-[290px] flex-col justify-between rounded-lg border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded text-white ${item.accent}`}>
            <Icon size={22} aria-hidden="true" />
          </span>
          <div className="rounded border border-line px-3 py-1 text-sm font-semibold">
            {item.score}
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold text-flame">{item.category}</p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">{item.name}</h3>
        <p className="mt-3 text-sm leading-6 text-ink/70">{item.summary}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm text-ink/50">适合：{item.bestFor}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tools.map((tool) => (
            <span className="rounded border border-line bg-paper px-2.5 py-1 text-xs font-medium" key={tool}>
              {tool}
            </span>
          ))}
        </div>
        <button className="mt-5 flex items-center gap-2 text-sm font-semibold text-marine" type="button">
          查看组合
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
