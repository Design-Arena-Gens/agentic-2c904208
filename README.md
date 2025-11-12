# Agentic Revenue Pilot

Interactive Next.js cockpit that simulates how an autonomous-style operator might string together AI-powered plays, launch timelines, and automation recipes for a micro online venture. The UI lets you configure risk posture, launch capital, and niche focus, then surfaces deterministic projections to help you reason about launch strategy.

> ⚠️ **Reality check:** The application does **not** guarantee profit. It generates heuristic roadmaps only. Real-world execution still requires validation, compliance, and hands-on management.

## Stack

- Next.js 14 (App Router, TypeScript)
- React 18
- API route (`POST /api/plan`) for programmatic plan generation
- Tailored UI components with pure CSS (no external UI kit)

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to experiment with configurations. The dashboard updates instantly and the API route can be queried with JSON payloads to retrieve the same plan data.

```bash
curl -X POST http://localhost:3000/api/plan \
  -H "Content-Type: application/json" \
  -d '{"nicheFocus":"AI growth for boutique gyms","capital":150,"riskLevel":"aggressive","executionMode":"content"}'
```

## Deployment

```bash
npm run build
npm start
```

The app is optimized for static hosting on Vercel. Use the provided deploy command (`vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-2c904208`) once the build succeeds.

## Project Structure

```
src/
  app/
    page.tsx            # Interactive control center
    layout.tsx          # Root layout + metadata
    api/plan/route.ts   # Plan synthesis API
    globals.css         # Visual styling
  components/           # UI building blocks
  lib/engine.ts         # Heuristic planning engine
```

## Extending

- Swap the heuristic engine with real data sources (marketplaces, ad platforms, etc.).
- Connect automations to Zapier, Make, n8n, or custom scripts.
- Layer on persistence (Supabase / Postgres) to track live metrics.

Always ensure downstream automations follow platform policies and truthful marketing practices. Use the generated plan as inspiration, not as a promise of revenue.
