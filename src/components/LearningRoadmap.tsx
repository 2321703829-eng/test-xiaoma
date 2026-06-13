import type { RoadmapStep } from '../types';

type LearningRoadmapProps = {
  steps: RoadmapStep[];
};

export function LearningRoadmap({ steps }: LearningRoadmapProps) {
  return (
    <section id="roadmap" className="mx-auto w-full max-w-7xl px-5 py-12 md:px-8">
      <div>
        <p className="section-kicker">Build Path</p>
        <h2 className="section-title">开发路线</h2>
      </div>

      <div className="mt-7 grid gap-4 lg:grid-cols-4">
        {steps.map((step, index) => (
          <article className="rounded-lg border border-line bg-white p-5" key={step.title}>
            <span className="text-sm font-semibold text-flame">0{index + 1}</span>
            <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-ink/60">{step.focus}</p>
            <p className="mt-5 rounded border border-line bg-paper p-3 text-sm font-medium">
              {step.output}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
