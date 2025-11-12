export type RiskLevel = "low" | "balanced" | "aggressive";
export type ExecutionMode = "content" | "product" | "services";

export interface AgentConfig {
  nicheFocus: string;
  capital: number;
  riskLevel: RiskLevel;
  executionMode: ExecutionMode;
}

export interface Opportunity {
  id: string;
  title: string;
  automationStack: string[];
  upfrontCost: number;
  expectedDailyRevenue: number;
  description: string;
  nextAction: string;
}

export interface LaunchMilestone {
  timestamp: string;
  label: string;
  detail: string;
}

export interface AutomationRecipe {
  id: string;
  name: string;
  cadence: string;
  objective: string;
  stack: string[];
  kpis: string[];
}

export interface AgentPlan {
  opportunities: Opportunity[];
  launchTimeline: LaunchMilestone[];
  automationRecipes: AutomationRecipe[];
  expectedDayOneRevenue: number;
  expectedDailyRevenue: number;
}

const RISK_MULTIPLIER: Record<RiskLevel, number> = {
  low: 0.6,
  balanced: 1,
  aggressive: 1.4
};

const MODE_FOCUS: Record<ExecutionMode, { boost: number; description: string }> = {
  content: { boost: 1.1, description: "AI content syndication & affiliate funnels" },
  product: { boost: 1.25, description: "AI-built micro products & launch automation" },
  services: { boost: 0.95, description: "AI-assisted microservices sold via marketplaces" }
};

const BASE_DAILY_OPPORTUNITIES: Opportunity[] = [
  {
    id: "micro-saas",
    title: "Micro SaaS Workflow Automator",
    upfrontCost: 15,
    expectedDailyRevenue: 140,
    description:
      "Auto-build a niche automation using templated API integrations. Package as a paid Zapier or Make scenario with a freemium gateway.",
    automationStack: ["Next.js agent studio", "Open source LLM", "Stripe checkout", "Zapier auto-publish"],
    nextAction: "Generate use-case pitch deck and auto-publish landing page."
  },
  {
    id: "affiliate-booster",
    title: "AI Affiliate Booster",
    upfrontCost: 8,
    expectedDailyRevenue: 95,
    description:
      "Scrape trending low competition products, generate SEO mini-sites, and drip social posts to micro-niche audiences.",
    automationStack: ["Supabase lead db", "Crawler", "Content generator", "Buffer autopost"],
    nextAction: "Seed the first three review pages and queue socials for 48h."
  },
  {
    id: "digital-kit",
    title: "Digital Template Kit",
    upfrontCost: 22,
    expectedDailyRevenue: 110,
    description:
      "Produce a set of niche templates (Notion, Canva, Sheets) and auto-list bundles across Gumroad, Etsy, and LemonSqueezy.",
    automationStack: ["Generative design prompts", "Multi-store uploader", "Email responder"],
    nextAction: "Compile proof-of-demand brief and auto-generate listing creatives."
  }
];

export function generateOpportunities(config: AgentConfig): Opportunity[] {
  const riskBoost = RISK_MULTIPLIER[config.riskLevel];
  const modeBoost = MODE_FOCUS[config.executionMode].boost;

  return BASE_DAILY_OPPORTUNITIES.map((opportunity, idx) => {
    const capitalConstraint = Math.min(1, config.capital / Math.max(opportunity.upfrontCost, 1));
    const variability = 0.85 + (idx + config.capital % 7) * 0.03;

    return {
      ...opportunity,
      expectedDailyRevenue: Math.round(
        opportunity.expectedDailyRevenue * riskBoost * modeBoost * capitalConstraint * variability
      ),
      upfrontCost: Math.max(5, Math.round(opportunity.upfrontCost * capitalConstraint)),
      description: `${opportunity.description} Focus: ${config.nicheFocus}.`,
      nextAction: `${opportunity.nextAction} Target micro-niche: ${config.nicheFocus}.`
    };
  }).sort((a, b) => b.expectedDailyRevenue - a.expectedDailyRevenue);
}

export function buildLaunchTimeline(config: AgentConfig): LaunchMilestone[] {
  const hours = [1, 3, 6, 12, 18, 24];
  const modeDescriptor = MODE_FOCUS[config.executionMode].description;
  return hours.map((hour) => ({
    timestamp: `T+${hour}h`,
    label: hour <= 6 ? "Build" : hour <= 18 ? "Launch" : "Scale",
    detail:
      hour <= 6
        ? `Deploy core assets for ${modeDescriptor}.`
        : hour <= 18
          ? `Activate distribution loops targeting ${config.nicheFocus}.`
          : `Kick-off revenue automation guardrails and reporting.`
  }));
}

export function buildAutomationRecipes(config: AgentConfig): AutomationRecipe[] {
  return [
    {
      id: "intake",
      name: "Demand Pulse Listener",
      cadence: "Hourly",
      objective: `Capture live demand spikes for ${config.nicheFocus}.`,
      stack: ["Google Trends monitor", "Reddit/Discord scrapers", "Notion CRM"],
      kpis: ["Fresh leads", "Keyword velocity", "Topic conversion rates"]
    },
    {
      id: "fulfillment",
      name: "Offer Launch Conveyor",
      cadence: "Daily",
      objective: "Transform researched opportunities into polished offers across marketplaces.",
      stack: ["Midjourney script", "Listing generator", "Auto upload workers"],
      kpis: ["Listings/day", "Listing QA score", "Market coverage"]
    },
    {
      id: "growth",
      name: "Revenue Feedback Engine",
      cadence: "Continuous",
      objective: "Balance ad spend, content velocity, and pricing to hit daily revenue target.",
      stack: ["Spend optimizer", "Email sequencer", "Pricing AI"],
      kpis: ["Daily net revenue", "ROI multiplier", "Churn prevention triggers"]
    }
  ];
}

export function synthesizeAgentPlan(config: AgentConfig): AgentPlan {
  const opportunities = generateOpportunities(config);
  const topOpportunity = opportunities[0];

  const expectedDayOneRevenue = Math.round(topOpportunity.expectedDailyRevenue * 0.65);
  const expectedDailyRevenue =
    opportunities.slice(0, 2).reduce((total, item) => total + item.expectedDailyRevenue, 0) * 0.9;

  return {
    opportunities,
    launchTimeline: buildLaunchTimeline(config),
    automationRecipes: buildAutomationRecipes(config),
    expectedDayOneRevenue,
    expectedDailyRevenue: Math.round(expectedDailyRevenue)
  };
}

export function describeExecutionMode(mode: ExecutionMode): string {
  return MODE_FOCUS[mode].description;
}
