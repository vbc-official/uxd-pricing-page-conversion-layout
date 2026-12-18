---
name: uxd-pricing-page-conversion-layout
description: >-
  Use when: Designing or optimizing a SaaS pricing page, upgrade modal, or plan comparison matrix. Structures SaaS and subscription pricing pages with clear tier differentiation, ethical anchoring, transparent billing toggles, and scannable feature comparison tables. Produces: Pricing page wireframe/layout spec covering header, billing toggle, tier cards, comparison matrix, and FAQ. | Kích hoạt khi cần: Thiết kế trang bảng giá SaaS minh bạch, neo giá hợp lý và dễ so sánh gói - Cấu trúc trang bảng giá SaaS và gói thuê bao với sự phân biệt gói rõ ràng, kỹ thuật neo giá đạo đức, nút chuyển chu kỳ thanh toán minh bạch và bảng so sánh tính năng dễ quét..
---

# High-Clarity SaaS Pricing Pages, Anchoring, and Plan Comparison (Thiết kế trang bảng giá SaaS minh bạch, neo giá hợp lý và dễ so sánh gói)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-pricing-page-conversion-layout`
> **VI Summary:** Cấu trúc trang bảng giá SaaS và gói thuê bao với sự phân biệt gói rõ ràng, kỹ thuật neo giá đạo đức, nút chuyển chu kỳ thanh toán minh bạch và bảng so sánh tính năng dễ quét.

## 1. When to Use / Khi nào kích hoạt
- Designing or optimizing a SaaS pricing page, upgrade modal, or plan comparison matrix.
- Fixing low plan-selection conversion caused by confusing tier names, hidden limits, or bloated feature tables.
- Introducing annual/monthly toggles, usage-based tiers, or enterprise custom plans.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Limit primary tier cards to 3-4 options (e.g., Free/Starter, Pro, Business, Enterprise) so users can compare without decision paralysis.
- Lead each card with who the plan is for and its primary value metric, not a 40-row checklist.
- Highlight one recommended tier clearly via subtle elevation/badge and keep billing toggle savings mathematically honest.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Tier & Pricing Model** | Plan names, monthly/annual prices, free trial/freemium terms, and primary billing metric (per seat, usage, flat). |
| **Target Buyer Personas** | Who each tier is built for (e.g., solo creator, growing team, regulated enterprise). |
| **Key Differentiators** | Top 4-6 features or usage limits that actually drive upgrades between tiers. |
| **Trust & Objection FAQs** | Refund policy, cancellation terms, security certifications, and procurement/invoicing options. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Architect the Above-the-Fold Pricing Header
  - Write a clear value-oriented headline and place the Monthly/Annual billing toggle directly above the cards with exact discount badge (e.g., 'Save 20%').
  - Display currency/seat assumptions clearly so the price per month never surprises users at checkout.

### Step 2: Design Tier Cards with Clear Hierarchy
  - Standardize card anatomy: Tier Name + 1-line Persona Fit -> Price & Billing Unit -> Primary CTA -> 4-6 Key Highlights (highlighting differences from the lower tier).
  - Visually anchor the recommended tier ('Most Popular' or 'Best for Teams') using border accent and primary-filled CTA while keeping sibling CTAs secondary.

### Step 3: Build a Scannable Feature Comparison Table
  - Place a detailed comparison matrix below the cards, grouped into 3-5 logical categories with sticky tier headers on scroll.
  - Use clear values ('Unlimited', 'Up to 10', checkmarks, or dashes) instead of vague marketing prose.

### Step 4: Address Buyer Objections & Enterprise Path
  - Add a concise 5-6 item FAQ addressing upgrades, downgrades, cancellation, and payment methods.
  - Include trust badges (SOC2, GDPR, customer logos) and a direct 'Contact Sales' / 'Book Demo' CTA for Enterprise.

### Step 5: Optimize Responsive Card Stacking
  - On mobile, stack cards in decision order (either Recommended first or Starter-to-Enterprise with quick jump pills) and convert wide comparison tables into single-plan tabs.
  - Ensure CTA buttons align horizontally across all cards on desktop regardless of description length.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Card Bullet Cap: 4-6 differentiator bullets per tier card; use 'Everything in [Lower Tier], plus:' to avoid repeating basics.
- Tier Count: 3 tiers optimal (4 max including Free or Enterprise) to prevent choice overload.
- Button Alignment Rule: Use CSS Grid/Flexbox subgrid so all card prices and CTA buttons align horizontally across the row.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Listing 25 identical checkmarks on every card, forcing users to hunt for what actually differs.
- [!] Showing annual-only monthly equivalents (e.g., '$19/mo*') in giant type while hiding 'billed annually at $228' in tiny gray text.
- [!] Breaking mobile comparison tables into horizontal scroll mazes without sticky plan names.

### Verification Checklist
- [ ] Pricing page wireframe/layout spec covering header, billing toggle, tier cards, comparison matrix, and FAQ.
- [ ] Tier card copy and differentiator hierarchy matrix.
- [ ] Mobile stacking and comparison-table adaptation spec.
- [ ] Transparency check confirming clear billing cadence, seat math, and cancellation terms.
