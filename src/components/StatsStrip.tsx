import type { LucideIcon } from 'lucide-react';

type Stat = {
  label: string;
  value: string;
  icon: LucideIcon;
};

type StatsStripProps = {
  stats: Stat[];
};

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <section className="border-y border-line bg-white/50">
      <div className="mx-auto grid w-full max-w-7xl gap-4 px-5 py-5 md:grid-cols-3 md:px-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="flex items-center gap-4" key={stat.label}>
              <span className="grid h-11 w-11 place-items-center rounded border border-line bg-paper">
                <Icon size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-sm text-ink/60">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
