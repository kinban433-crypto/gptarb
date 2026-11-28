# GPTARB — Language Center

The school-style section architecture (utility bar, stacked hero, four strength
cards, clubs and gallery sections) was derived by scraping the reference layout
with `scrapling` (D4Vinci/Scrapling) into `reference-structure.json`. Only the
structure was used — all copy and imagery are GPTARB's own.

A subtle zigzag stitch motif (`.stitch-rule` / `.stitch-mark` in `globals.css`)
is inspired by the embroidery paths in simpsoka/zigzag. It is a pure inline SVG
CSS background — no runtime dependency or image request.

Design decisions live in `DESIGN.md`; agent rules in `SKILL.md`. Both follow the
`DESIGN.md` convention (VoltAgent/awesome-claude-design) and the design-skill
format from bergside/awesome-design-skills + bergside/typeui. Grida and
everything-claude-code are workflow tools for designers/agents, not site
dependencies, so they are not installed into the app.

A complete redesign of the GPTARB site, planned from current design research
(see `DESIGN-PLAN.md`) and rebuilt from a clean source tree.

## Run

```bash
npm install
npm run dev
```

## Verify

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Design

- Original limestone / brass / emerald palette: paper `#F7F4ED`, ink `#0F172A`,
  Atlas emerald `#0D5C46`, brushed brass `#B8863B`. The old token names
  (`cobalt`, `terracotta`, `aubergine`) now alias those colours, so components
  did not need rewriting.
- Hero: daylight study-architecture photo at 0.9 opacity with the specified
  ivory gradient (`#F6F5F0 48% → rgba(246,245,240,.45)`), parallax on scroll and
  a load-in timeline (headline lines → gold rule → CEFR card → supporting copy).
- The CEFR A1–C2 card is a real mini-diagnostic: each pill swaps in its target
  exam, outcome, estimated duration and next Casablanca cohort date, with two
  distinct actions (2-minute level test / programme PDF on WhatsApp). The
  booking CTA lives only in the navbar.
- Programme cards follow the supplied editorial reference: faint photo inside
  the card, Cormorant Garamond serif title, arrow top-right, price + action below.
- Bricolage Grotesque display, DM Sans body, IBM Plex Mono codes/prices,
  IBM Plex Sans Arabic + Amiri for RTL.
- Flat CEFR "level ladder" hero over a desaturated Casablanca architecture
  photo with a paper gradient (mirrors in RTL); no 3D globe, no video, no WebGL.
- Sections: hero → proof → 3-click Level Finder → programmes + live MAD
  configurator → method (study photo) → outcomes → Casablanca photo strip →
  free resource vault → FAQ → final CTA → footer.
- Photography lives in `public/images/gptars/` (hero architecture, four
  programme frames, method close-up, Casablanca campus). Programme cards use a
  16:10 frame with a 0.7s ease-out hover zoom; hero and Casablanca images have
  GSAP ScrollTrigger parallax; the method portrait reveals with a clip-path.
- The `.webp` files are converted from the four photos you supplied (the Flux
  architecture, palm façade, writing and maths images), mapped to the seven
  requested filenames. Each photo is now used where it matches its description:
  the writing photo for German / English / French / SVT / Éco / 1ère cards and
  the Method section, the maths-equations photo only for Maths / Physique-Chimie,
  the palm façade for Casablanca, and the architecture photo for the hero.
  Replace any of them with a same-named file and no code change is needed.
- Images are desaturated with a light colour wash so they stay inside the
  palette; the only remaining CC credit is on the older boulevard photograph.
- Sticky mobile booking CTA; one primary action throughout.
- FR / عربي / EN / DE with full RTL mirroring; choice persists in localStorage.
- Lenis + GSAP ScrollTrigger, transform/opacity only, reduced-motion fallback.
- A tiny script in `layout.tsx` strips `bis_skin_checked` / `bis_register` /
  `__processed_*` attributes injected by browser-security extensions before
  hydration, preventing spurious React hydration warnings.

## Configure

`src/config/site.ts` holds brand, contact and palette. Replace the marked
placeholder phone/WhatsApp number and street address before launch. All UI copy
lives in `src/i18n/translations.ts`; structured data is in `src/app/layout.tsx`.
