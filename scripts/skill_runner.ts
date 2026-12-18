import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "292",
  "slug": "uxd-pricing-page-conversion-layout",
  "title": "High-Clarity SaaS Pricing Pages, Anchoring, and Plan Comparison",
  "description": "Structures SaaS and subscription pricing pages with clear tier differentiation, ethical anchoring, transparent billing toggles, and scannable feature comparison tables.",
  "category": "UI/UX & Design Systems",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Tier & Pricing Model",
      "detail": "Plan names, monthly/annual prices, free trial/freemium terms, and primary billing metric (per seat, usage, flat)."
    },
    {
      "field": "Target Buyer Personas",
      "detail": "Who each tier is built for (e.g., solo creator, growing team, regulated enterprise)."
    },
    {
      "field": "Key Differentiators",
      "detail": "Top 4-6 features or usage limits that actually drive upgrades between tiers."
    },
    {
      "field": "Trust & Objection FAQs",
      "detail": "Refund policy, cancellation terms, security certifications, and procurement/invoicing options."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Architect the Above-the-Fold Pricing Header",
      "actions": [
        "Write a clear value-oriented headline and place the Monthly/Annual billing toggle directly above the cards with exact discount badge (e.g., 'Save 20%').",
        "Display currency/seat assumptions clearly so the price per month never surprises users at checkout."
      ]
    },
    {
      "stepTitle": "Design Tier Cards with Clear Hierarchy",
      "actions": [
        "Standardize card anatomy: Tier Name + 1-line Persona Fit -> Price & Billing Unit -> Primary CTA -> 4-6 Key Highlights (highlighting differences from the lower tier).",
        "Visually anchor the recommended tier ('Most Popular' or 'Best for Teams') using border accent and primary-filled CTA while keeping sibling CTAs secondary."
      ]
    },
    {
      "stepTitle": "Build a Scannable Feature Comparison Table",
      "actions": [
        "Place a detailed comparison matrix below the cards, grouped into 3-5 logical categories with sticky tier headers on scroll.",
        "Use clear values ('Unlimited', 'Up to 10', checkmarks, or dashes) instead of vague marketing prose."
      ]
    },
    {
      "stepTitle": "Address Buyer Objections & Enterprise Path",
      "actions": [
        "Add a concise 5-6 item FAQ addressing upgrades, downgrades, cancellation, and payment methods.",
        "Include trust badges (SOC2, GDPR, customer logos) and a direct 'Contact Sales' / 'Book Demo' CTA for Enterprise."
      ]
    },
    {
      "stepTitle": "Optimize Responsive Card Stacking",
      "actions": [
        "On mobile, stack cards in decision order (either Recommended first or Starter-to-Enterprise with quick jump pills) and convert wide comparison tables into single-plan tabs.",
        "Ensure CTA buttons align horizontally across all cards on desktop regardless of description length."
      ]
    }
  ],
  "rules": [
    "Card Bullet Cap: 4-6 differentiator bullets per tier card; use 'Everything in [Lower Tier], plus:' to avoid repeating basics.",
    "Tier Count: 3 tiers optimal (4 max including Free or Enterprise) to prevent choice overload.",
    "Button Alignment Rule: Use CSS Grid/Flexbox subgrid so all card prices and CTA buttons align horizontally across the row."
  ],
  "pitfalls": [
    "Listing 25 identical checkmarks on every card, forcing users to hunt for what actually differs.",
    "Showing annual-only monthly equivalents (e.g., '$19/mo*') in giant type while hiding 'billed annually at $228' in tiny gray text.",
    "Breaking mobile comparison tables into horizontal scroll mazes without sticky plan names."
  ],
  "checklist": [
    "Pricing page wireframe/layout spec covering header, billing toggle, tier cards, comparison matrix, and FAQ.",
    "Tier card copy and differentiator hierarchy matrix.",
    "Mobile stacking and comparison-table adaptation spec.",
    "Transparency check confirming clear billing cadence, seat math, and cancellation terms."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
