interface InsightsPanelProps {
  nicheFocus: string;
  executionModeDescription: string;
}

export function InsightsPanel({ nicheFocus, executionModeDescription }: InsightsPanelProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
      <header className="mb-4">
        <p className="text-sm uppercase tracking-[0.2em] text-rose-300">Operator Notes</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-50">Oversight Checklist</h2>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-rose-200/80">Reality Check</p>
          <p>
            The simulation highlights hypothetical returns. Real-world cashflow depends on offer-market fit,
            distribution channel costs, compliance, and the execution quality of any third-party automations you connect.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-amber-200/80">Operational Guardrails</p>
          <ul className="space-y-2">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300" />
              <span>Validate monetization platforms&apos; terms before launching templates or offers.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300" />
              <span>Set alerts for payment provider disputes and marketplace policy changes.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300" />
              <span>Invest in audience trust building; pair automation with genuine value creation.</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Focus Summary</p>
        <p className="mt-2">
          Strategy aligned to micro-niche: <span className="font-semibold text-emerald-200">{nicheFocus}</span>. Execution
          stream emphasizes <span className="font-semibold text-sky-200">{executionModeDescription}</span>. Configure your
          own automations or integrate with managed services to operationalize responsibly.
        </p>
      </div>
    </section>
  );
}
