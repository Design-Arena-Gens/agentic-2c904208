import type { AutomationRecipe } from "@/lib/engine";

interface AutomationRecipesProps {
  recipes: AutomationRecipe[];
}

export function AutomationRecipes({ recipes }: AutomationRecipesProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Control Tower</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-50">Automation Sequences</h2>
        <p className="mt-2 text-sm text-slate-400">
          Each recipe bundles data collection, generation, distribution, and monetization loops that can be wired into no-code tooling or custom scripts.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {recipes.map((recipe) => (
          <article
            key={recipe.id}
            className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5 transition hover:border-violet-500/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{recipe.cadence}</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-100">{recipe.name}</h3>
            <p className="mt-2 text-sm text-slate-300">{recipe.objective}</p>

            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Stack</p>
              <ul className="mt-2 flex flex-wrap gap-2 text-xs text-slate-200">
                {recipe.stack.map((item) => (
                  <li key={item} className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">KPIs</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-200">
                {recipe.kpis.map((kpi) => (
                  <li key={kpi} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {kpi}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
