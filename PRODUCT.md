# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Hiring managers, Directors of IT/AI, and Governance leads in regulated enterprises (pharma, healthcare, financial services, higher education):** Evaluating Luis Cañadilla's credibility, strategic depth, and hands-on execution in enterprise AI adoption and governance, often arriving from LinkedIn during recruitment, partnership, or internal promotion reviews.
- **Peers and enterprise stakeholders (Compliance, Legal, IT Operations):** Reading production case studies to see how responsible AI principles (human-in-the-loop gates, data boundaries, GDPR/EU AI Act alignment, adoption measurement) translate into real working systems.

## Product Purpose

`luiscanadilla.me` is Luis Cañadilla's professional portfolio and case-study dossier. Its purpose is to demonstrate proof of work bridging practical AI execution (Microsoft 365 Copilot, Copilot Studio, Power Platform) with enterprise AI adoption and governance in regulated industries, overcoming a non-traditional academic path through rigorous, outcome-backed production evidence.

Success means a decision-maker understands Luis's positioning within 5 seconds on the home page, trusts the editorial rigor of his case studies, and clicks through to connect on LinkedIn or read a full case study without friction.

## Positioning

Unlike theoretical AI governance consultants who only author slide decks, or junior automation builders who ship scripts without risk awareness, Luis pairs hands-on production delivery with risk-first governance design (human approval gates, tenant data boundaries, audit trails, and measured adoption).

## Operating Context

- Primary traffic arrives from LinkedIn profiles, CVs, and direct shares on desktop and mobile browsers, predominantly during business hours under bright office lighting.
- Content is bilingual (English and Spanish toggle) for European/Madrid and international enterprise audiences.
- Built on Next.js 16 (App Router) + Once UI primitives, deployed to Vercel from GitHub (`LuisCPons/luiscanadilla.me`).
- Case studies are stored as MDX files under `src/app/work/projects/` and use Mermaid architecture diagrams, sanitized screenshots, and business impact metrics.

## Capabilities and Constraints

- Must preserve full English/Spanish (`EN | ES`) switching and light/dark theme switching.
- Must preserve all four existing case studies (`withdrawal-reconciliation`, `ie-onboarding`, `visa-set-builder`, `paddockplan`) and all current routes (`/`, `/about`, `/work`, `/work/[slug]`).
- Must never disclose confidential internal details from Norgine; production case studies remain rooted in IE University deployments plus exploratory personal work (`paddockplan`).
- No newsletter engine or unrequested backend additions; keep static/SSG performance fast and maintainable.

## Brand Commitments

- **Name:** Luis Cañadilla (`LC` monogram).
- **Role:** AI Adoption & Governance Specialist (Norgine; formerly Operations & Data Specialist & Internal AI Champion at IE University).
- **Visual Direction:** Editorial Ejecutivo — authoritative editorial serif headings paired with crisp technical sans-serif body and monospace data/code, warm stone/paper light-first palette with a restrained deep pharmaceutical petrol/emerald accent, and a fully calibrated dark mode.
- **Confirmed Anti-References:** Generic AI templates, Inter-everywhere typography, neon cyan (`#38bdf8`) accents, purple-to-blue glowing background gradients, forced white cards in dark mode, and floating vanity KPI counters.

## Evidence on Hand

- Portrait photography: `public/images/avatar.jpg`.
- Four production/exploratory MDX case studies with screenshots and Mermaid architecture diagrams (`src/app/work/projects/`).
- Verified metrics from IE University deployments (834 visa documents automated in a single intake, ~90% reduction in weekly reconciliation time, 6 team members using AI agents daily, ~60% faster document generation per student, ~20% SLA breach reduction).
- Absent: No Norgine internal screenshots or internal metrics (must not be fabricated).

## Product Principles

1. **Substance over ornament:** Every visual element reinforces analytical credibility, auditability, and calm authority.
2. **Reading comfort first:** Case studies and biographical narratives must read like well-typeset institutional briefs (`65–72ch` measure, generous leading, balanced headings).
3. **Truthful governance posture:** Framing highlights risk boundaries, human-in-the-loop checkpoints, and measurable outcomes rather than AI hype.
4. **Universal legibility:** Both light mode (default) and dark mode meet WCAG AA contrast across every surface, badge, metric, and diagram.

## Accessibility & Inclusion

- WCAG 2.1 AA minimum contrast (`>= 4.5:1` body text, `>= 3:1` large text and interactive boundaries) across both light and dark themes.
- Keyboard navigable header, toggles, cards, and links with visible focus rings and `prefers-reduced-motion` compliance.
