import type { TemplateItem } from '../types';

type ProjectTemplatesProps = {
  templates: TemplateItem[];
};

export function ProjectTemplates({ templates }: ProjectTemplatesProps) {
  return (
    <section id="templates" className="bg-ink py-12 text-paper">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker text-paper/60">Starter Kits</p>
            <h2 className="section-title text-paper">项目模板</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-paper/60">
            每个模板都对应一个真实开发场景，后续可以扩展为脚手架生成器。
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {templates.map((template) => {
            const Icon = template.icon;

            return (
              <article className="rounded-lg border border-paper/20 bg-paper/10 p-5" key={template.name}>
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded bg-paper text-ink">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="rounded border border-paper/20 px-2.5 py-1 text-xs text-paper/70">
                    {template.status}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{template.name}</h3>
                <p className="mt-2 text-sm leading-6 text-paper/60">{template.description}</p>
                <p className="mt-5 text-sm font-semibold text-paper">{template.stack}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
