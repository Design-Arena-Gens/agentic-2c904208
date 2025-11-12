import { NextResponse } from "next/server";
import { AgentConfig, synthesizeAgentPlan } from "@/lib/engine";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<AgentConfig>;

  const config: AgentConfig = {
    nicheFocus: body.nicheFocus ?? "AI productivity playbooks for solo founders",
    capital: Number(body.capital ?? 120),
    riskLevel: (body.riskLevel as AgentConfig["riskLevel"]) ?? "balanced",
    executionMode: (body.executionMode as AgentConfig["executionMode"]) ?? "product"
  };

  const plan = synthesizeAgentPlan(config);

  return NextResponse.json({
    config,
    plan,
    generatedAt: new Date().toISOString()
  });
}
