import type { LaunchMilestone } from "@/lib/engine";

interface LaunchTimelineProps {
  timeline: LaunchMilestone[];
}

export function LaunchTimeline({ timeline }: LaunchTimelineProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">T+24h Auto-Launch</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-50">First-Day Sprint Blueprint</h2>
        <p className="mt-2 text-sm text-slate-400">
          Sequenced execution map chaining research, build, launch, and monetization triggers without manual oversight.
        </p>
      </header>

      <ol className="relative border-l border-slate-700/60">
        {timeline.map((milestone, index) => (
          <li key={milestone.timestamp} className="mb-8 ml-6 last:mb-0">
            <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full border border-emerald-400/80 bg-emerald-500/20 text-xs font-semibold text-emerald-200">
              {index + 1}
            </span>
            <div className="flex flex-col gap-1 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-slate-700/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                  {milestone.timestamp}
                </span>
                <span className="rounded-full border border-emerald-500/50 bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase text-emerald-200">
                  {milestone.label}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">{milestone.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
