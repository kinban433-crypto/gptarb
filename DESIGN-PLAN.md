# GPTARB — Redesign Plan (v2)

## 1. Research basis

| Source | What it told us |
|---|---|
| Figma, *Top Web Design Trends 2026* | Typography is the hero: oversized/expressive headlines, variable fonts, kinetic type. Vibrant disciplined palettes, experimental navigation, motion with purpose, sustainable/accessible design. |
| Colorlib, *22 Best Language School Websites 2026* | Winning patterns: structured course grid, warm-but-clean palette, prominent enrollment CTA, breakdown by language/level, accreditation proof, resource library, clear booking. |
| Education landing-page guides (GitNexa, Zenler, Lapa Ninja) | Proven flow: hero CTA → outcomes → curriculum → social proof → credibility → pricing → FAQ → final CTA. One primary CTA, sticky on mobile, scannable sections, data not adjectives. |
| Zellige / Moroccan geometry references | Restrained 3–4 colour system on a white ground: cobalt, terracotta, forest green, ochre; eight-point star geometry; large repeat scale. White ground keeps pattern calm. |

## 2. Design direction — **"Bold Atlas"**

A deliberate break from the previous limestone + brass serif + 3D globe:

- **Canvas:** cool paper `#F5F4F0`; **ink** `#111827`.
- **Accents (zellige-derived, 3 only):** cobalt `#1D4ED8`, terracotta `#C2410C`, forest `#166534`. Aubergine `#2E1A47` for the dark CTA band.
- **Type:** `Bricolage Grotesque` (display, 600–800), `DM Sans` (body), `IBM Plex Mono` (codes/prices), `IBM Plex Sans Arabic` + `Amiri` (RTL). No serif on latin.
- **Grid:** asymmetric editorial columns, visible 1px ink/10 rules, large section numerals `01 — 06`, persistent left index rail on desktop.
- **Colour coding:** each language family gets one accent (German = cobalt, English = terracotta, French = forest). Cards are flat, not glossy.
- **Hero:** oversized kinetic headline + inline **3-step Level Finder** (objective → level → schedule). No 3D hero. A flat "level ladder" A1→C1 visual sits beside it.
- **Mobile:** sticky bottom booking CTA, one column, 44px+ tap targets.

## 3. Page architecture (each section has one job)

1. **Header** — wordmark, 4 locales, nav, single WhatsApp CTA.
2. **Hero + Level Finder** — instant clarity, 3 clicks → exact module code + MAD price + pre-filled WhatsApp.
3. **Proof strip** — 4 hard numbers (≤12 group, monthly mock exams, 45-min diagnostic, 6j/7).
4. **Programmes** — tabs (All / Languages / Bac), colour-coded course cards, live MAD bundle calculator (−10% / −15%).
5. **Method** — 4 dated steps with big numerals.
6. **Outcomes** — exam target table (Goethe A1–B2, IELTS, TCF, Bac) with pass-rate metrics, not adjectives.
7. **Free vault** — annales + checklists, phone gate, real file download.
8. **FAQ** — pricing, catch-up, group size, certification, schedule.
9. **Final CTA** — aubergine band, one action.
10. **Footer** — address, hours, phone, WhatsApp, locales.

## 4. Interaction & motion spec

- Lenis smooth scroll + GSAP ScrollTrigger reveals; **transform/opacity only**.
- Counters via proxy object (no layout writes); marquee via CSS `transform`.
- `prefers-reduced-motion`: all motion off, content visible.
- No `<video>`, no WebGL, no shaders. Static photography only.
- Booking modal reused: `[data-booking]`, `[data-module]`, `[data-context]` delegate → pre-filled WhatsApp to the configured number.

## 5. Localization & SEO

- FR / عربي / EN / DE; 100% of visible strings in a typed dictionary. Arabic sets `dir="rtl"`, `lang="ar"`; layout uses logical properties (`ps-`, `pe-`, `ms-`, `me-`, `text-start`) so everything mirrors.
- `EducationalOrganization` + `Course` JSON-LD with MAD offers; metadata + alternates.

## 6. Build order

1. Config + i18n + providers + global styles.
2. Header / Hero / Level Finder / Proof.
3. Programs + calculator / Method / Outcomes.
4. Vault / FAQ / Final CTA / Footer / booking modal.
5. `tsc` → `lint` → `build` → Playwright at 1440×900 & 390×844 across all four locales.

## 7. Configurable placeholders (to be replaced by owner)

Brand name is GPTARB. Phone/WhatsApp and street address remain clearly marked placeholders in `src/config/site.ts` — the owner must supply real values before launch.
