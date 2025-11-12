"use client";

import { useMemo, useState } from "react";
import { AgentConfigurator, ConfigState } from "@/components/AgentConfigurator";
import { RevenueOverview } from "@/components/RevenueOverview";
import { OpportunityGrid } from "@/components/OpportunityGrid";
import { LaunchTimeline } from "@/components/LaunchTimeline";
import { AutomationRecipes } from "@/components/AutomationRecipes";
import { InsightsPanel } from "@/components/InsightsPanel";
import { describeExecutionMode, synthesizeAgentPlan } from "@/lib/engine";

const INITIAL_CONFIG: ConfigState = {
  nicheFocus: "AI productivity playbooks for solo founders",
  capital: 120,
  riskLevel: "balanced",
  executionMode: "product"
};

export default function HomePage() {
  const [config, setConfig] = useState<ConfigState>(INITIAL_CONFIG);
  const plan = useMemo(() => synthesizeAgentPlan(config), [config]);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-10 text-slate-100 md:px-10">
      <header className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-sky-300">Agentic Revenue Lab</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-50 md:text-5xl">
              Auto-orchestrated AI venture cockpit
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Configure a micro-niche and risk appetite, then review instantly generated go-to-market plays, launch
              timelines, and automation recipes engineered to help new operators reach early cashflow with minimal
              manual oversight.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-emerald-500/50 bg-emerald-500/10 p-6 text-sm text-emerald-100">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">Agent Snapshot</p>
            <p>
              Mode: <span className="font-semibold text-white">{config.executionMode.toUpperCase()}</span>
            </p>
            <p>
              Focus: <span className="font-semibold text-white">{config.nicheFocus}</span>
            </p>
            <p>
              Risk: <span className="font-semibold text-white">{config.riskLevel.toUpperCase()}</span>
            </p>
          </div>
        </div>
      </header>

      <AgentConfigurator
        {...config}
        onConfigChange={(partial) => setConfig((prev) => ({ ...prev, ...partial }))}
      />

      <RevenueOverview
        expectedDayOneRevenue={plan.expectedDayOneRevenue}
        expectedDailyRevenue={plan.expectedDailyRevenue}
        capital={config.capital}
      />

      <OpportunityGrid opportunities={plan.opportunities} />

      <div className="grid gap-6 lg:grid-cols-2">
        <LaunchTimeline timeline={plan.launchTimeline} />
        <AutomationRecipes recipes={plan.automationRecipes} />
      </div>

      <InsightsPanel
        nicheFocus={config.nicheFocus}
        executionModeDescription={describeExecutionMode(config.executionMode)}
      />

      <footer className="pb-12 pt-6 text-center text-xs text-slate-500">
        This dashboard synthesizes opportunities using deterministic heuristics. Real revenue requires validation,
        compliance, and ethical execution.
      </footer>
    </main>
  );
}
