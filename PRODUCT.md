# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: recruiters and talent teams screening for hybrid CAE + ML / simulation-automation roles. They skim fast for impact, keywords and proof, often on a phone, before forwarding a profile to an engineering lead. Secondary: engineering leads who open the project detail to judge depth.

## Product Purpose
Personal recruiter portfolio for Alfred Chettiar, Lead CAE Durability & Simulation Automation Engineer (3.5+ years R&D at Royal Enfield). Success: a visitor understands within 30 seconds who he is, what he has delivered, and how to contact him or download the resume.

## Positioning
A physics-literate ML engineer: his edge is understanding the structural mechanics (durability, fatigue, FE) behind the models he builds, backed by industry results and a public, benchmarked surrogate-optimization project.

## Operating Context
Visitors arrive from LinkedIn, email or a resume link (OpenGraph preview card exists). First pass is a skim: hero, key results, then four project cards (image, title, one-line summary, two headline numbers) in a 2×2 grid, publications and contact, all within about four desktop screens. A card opens its full write-up (Problem / Method / Result, figures) as a panel under its row; one panel at a time, collapsible, deep-linkable (e.g. `#psd-frame`).

## Capabilities and Constraints
- Static HTML5, CSS3 and vanilla JS; no build step; deploys from `main` via GitHub Pages.
- Must stay fast and mobile responsive.
- Copy rule (Nov 2026): wording may be shortened and restructured (e.g. Problem / Method / Result), but no new claims; every fact stays traceable to the previous site, or SPEC.md.
- Owner chose a light theme in a materials-test-datasheet direction (binding): executive summary and key results at the top, scannable in 15 seconds, numbered project sections with Problem / Method / Result, generous whitespace.

## Evidence on Hand
- Impact metrics and publications from SPEC.md.
- P-01 (DVP Copilot, v1.0.0, Dec 2026): numbers come from `docs/progress/M4.md` and `M5.md` in https://github.com/AlfredChettiar/dvp-copilot (52-request benchmark, guardrails before/after, 12 held-out requests, surrogate validation). The demo video (`assets/dvp-copilot/demo.mp4`, a 720p re-encode of `docs/img/demo_web.mp4` from that repo) and its poster lead the panel; the DVP Copilot section and video name no paid CAE tools (say post-processing). (Replaced the FRAMED benchmark card, which overlapped with P-02.)
- P-02 (PSD frame optimization) numbers and figures come from `projects/psd-frame/README.md` and `assets/psd-frame/`. The full report lives in the repo only and is not linked from the main page (owner's choice).
- The expandable SAE paper details in Publications (Dec 2026) come from the published paper SAE 2026-28-0207 only; it reports thicknesses and mass normalized, so none are shown.
- Resume PDF: `assets/Alfred_Resume.pdf`. OG image: `assets/og-image.png`.
- No testimonials, logos or employer artwork; do not fabricate any. Enterprise work is proprietary and described at a high level only.
- Journal titles, co-authors, years and volumes come from the résumé PDF (titles fixed Nov 2026; Dec 2026: full IJNLM author list, JRPC is vol. 43, 2024).
- Résumé PDF (Dec 2026) lists DVP Copilot in place of the "Automated Durability Validation & Data Pipeline" project entry (that pipeline is still in the Royal Enfield experience bullets), the 90% peak band and Bangalore.
- Spelling: American English (optimization, modeling, standardized), matching the résumé and the SAE paper title. Published paper titles are quoted verbatim, including their own spelling ("fibres").

## Product Principles
1. Every number shown must be traceable to a source; no inflated or unverified claims.
2. Lead with physics understanding, prove it with ML results.
3. Scannable in 30 seconds on a phone; depth on demand.
4. Honest limitations stay visible next to results.

## Accessibility & Inclusion
WCAG 2.1 AA contrast, keyboard access, visible focus, 44px touch targets, and full prefers-reduced-motion support.
