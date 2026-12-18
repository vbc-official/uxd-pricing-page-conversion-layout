#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
