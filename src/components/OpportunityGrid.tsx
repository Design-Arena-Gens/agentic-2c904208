import type { Opportunity } from "@/lib/engine";

interface OpportunityGridProps {
  opportunities: Opportunity[];
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export function OpportunityGrid({ opportunities }: OpportunityGridProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
      <header className="mb-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-violet-300">Validated Plays</p>
          <h2 className="text-2xl font-bold text-slate-50">Automatable Revenue Engines</h2>
        </div>
        <span className="text-xs text-slate-400">
          Score weighted by niche fit, automation leverage, and 7-day liquidity potential.
        </span>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {opportunities.map((opportunity) => (
          <article
            key={opportunity.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-950/50 p-5 transition hover:border-sky-500/60 hover:shadow-[0_0_25px_rgba(56,189,248,0.15)]"
          >
            <div>
              <h3 className="text-lg font-semibold text-slate-100">{opportunity.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{opportunity.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm text-slate-200">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Upfront</p>
                <p className="mt-1 text-base font-semibold text-rose-200">{formatCurrency(opportunity.upfrontCost)}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Daily Potential</p>
                <p className="mt-1 text-base font-semibold text-emerald-200">
                  {formatCurrency(opportunity.expectedDailyRevenue)}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Automation Stack</p>
              <ul className="mt-2 flex flex-wrap gap-2 text-xs">
                {opportunity.automationStack.map((item) => (
                  <li key={item} className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-slate-200">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Immediate Move</p>
              <p className="mt-2 leading-relaxed text-slate-300">{opportunity.nextAction}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
