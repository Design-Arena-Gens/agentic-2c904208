interface RevenueOverviewProps {
  expectedDayOneRevenue: number;
  expectedDailyRevenue: number;
  capital: number;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export function RevenueOverview({ expectedDayOneRevenue, expectedDailyRevenue, capital }: RevenueOverviewProps) {
  const breakEvenDays = capital > 0 ? Math.max(1, Math.round(capital / Math.max(expectedDailyRevenue, 1))) : 1;
  return (
    <section className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/40 p-6 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-300/80">Day 1 target</p>
        <h3 className="mt-3 text-3xl font-bold text-emerald-100">{formatCurrency(expectedDayOneRevenue)}</h3>
        <p className="mt-2 text-sm text-slate-400">
          Simulated revenue potential across the top automation sequence within the first 24 hours.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
        <p className="text-xs uppercase tracking-[0.35em] text-sky-300/80">Stabilized daily</p>
        <h3 className="mt-3 text-3xl font-bold text-sky-100">{formatCurrency(expectedDailyRevenue)}</h3>
        <p className="mt-2 text-sm text-slate-400">
          Projected daily cashflow once automations compound and distribution loops lock in.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
        <p className="text-xs uppercase tracking-[0.35em] text-violet-300/80">Break-even runway</p>
        <h3 className="mt-3 text-3xl font-bold text-violet-100">{breakEvenDays} days</h3>
        <p className="mt-2 text-sm text-slate-400">
          Estimated time to recoup the configured launch capital at current revenue velocity.
        </p>
      </div>
    </section>
  );
}
