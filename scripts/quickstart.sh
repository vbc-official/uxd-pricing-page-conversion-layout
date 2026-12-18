#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="292"
SKILL_SLUG="uxd-pricing-page-conversion-layout"
REPO_URL="https://github.com/vbc-official/uxd-pricing-page-conversion-layout.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Tier & Pricing Model" "Plan names, monthly/annual prices, free trial/freemium terms, and primary billing metric (per seat, usage, flat)."
  printf '  - %s: %s\n' "Target Buyer Personas" "Who each tier is built for (e.g., solo creator, growing team, regulated enterprise)."
  printf '  - %s: %s\n' "Key Differentiators" "Top 4-6 features or usage limits that actually drive upgrades between tiers."
  printf '  - %s: %s\n' "Trust & Objection FAQs" "Refund policy, cancellation terms, security certifications, and procurement/invoicing options."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Pricing page wireframe/layout spec covering header, billing toggle, tier cards, comparison matrix, and FAQ."
  printf '%s\n' "2. [ ] Tier card copy and differentiator hierarchy matrix."
  printf '%s\n' "3. [ ] Mobile stacking and comparison-table adaptation spec."
  printf '%s\n' "4. [ ] Transparency check confirming clear billing cadence, seat math, and cancellation terms."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
