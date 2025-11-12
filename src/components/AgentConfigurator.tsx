import { ExecutionMode, RiskLevel } from "@/lib/engine";
import { ChangeEvent } from "react";

export interface ConfigState {
  nicheFocus: string;
  capital: number;
  riskLevel: RiskLevel;
  executionMode: ExecutionMode;
}

export interface AgentConfiguratorProps extends ConfigState {
  onConfigChange: (partial: Partial<ConfigState>) => void;
}

const riskLabels: Record<RiskLevel, string> = {
  low: "Low risk",
  balanced: "Balanced",
  aggressive: "Aggressive"
};

const modeLabels: Record<ExecutionMode, string> = {
  content: "Content + Affiliate",
  product: "Digital Products",
  services: "Micro Services"
};

export function AgentConfigurator({
  nicheFocus,
  capital,
  riskLevel,
  executionMode,
  onConfigChange
}: AgentConfiguratorProps) {
  const handleNumericChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    onConfigChange({ capital: Number.isNaN(value) ? 0 : value });
  };

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur">
      <header className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-sky-400">Configuration</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-50">Agent Launch Controls</h2>
        </div>
        <span className="rounded-full border border-sky-500/40 bg-sky-500/20 px-4 py-1 text-xs font-semibold text-sky-200">
          Live simulation
        </span>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Target micro-niche
          <input
            className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-base text-slate-100 outline-none transition focus:border-sky-500/70 focus:shadow-[0_0_0_2px_rgba(56,189,248,0.25)]"
            placeholder="e.g. AI automation for real estate agents"
            value={nicheFocus}
            onChange={(event) => onConfigChange({ nicheFocus: event.target.value })}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-200">
          Available launch capital (USD)
          <input
            type="number"
            min={0}
            step={5}
            className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-base text-slate-100 outline-none transition focus:border-sky-500/70 focus:shadow-[0_0_0_2px_rgba(56,189,248,0.25)]"
            value={capital}
            onChange={handleNumericChange}
          />
        </label>

        <div className="flex flex-col gap-2 text-sm text-slate-200">
          Risk posture
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(riskLabels) as RiskLevel[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onConfigChange({ riskLevel: level })}
                className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                  riskLevel === level
                    ? "border-sky-500/80 bg-sky-500/20 text-sky-100 shadow-[0_0_15px_rgba(56,189,248,0.25)]"
                    : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                }`}
              >
                {riskLabels[level]}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="mb-2 text-sm text-slate-200">Primary automation stream</p>
          <div className="grid gap-3 md:grid-cols-3">
            {(Object.keys(modeLabels) as ExecutionMode[]).map((mode) => (
              <button
                type="button"
                key={mode}
                onClick={() => onConfigChange({ executionMode: mode })}
                className={`rounded-2xl border px-5 py-4 text-left transition ${
                  executionMode === mode
                    ? "border-emerald-400/80 bg-emerald-500/20 text-emerald-100 shadow-[0_0_20px_rgba(52,211,153,0.35)]"
                    : "border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-700"
                }`}
              >
                <p className="text-sm font-semibold uppercase text-slate-300">{mode.toUpperCase()}</p>
                <p className="mt-2 text-sm">{modeLabels[mode]}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
