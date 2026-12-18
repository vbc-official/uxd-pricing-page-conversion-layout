#!/usr/bin/env python3
"""Python runner and input validator for uxd-pricing-page-conversion-layout."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
