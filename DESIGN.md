# GPTARB — DESIGN.md

> Source of truth for visual decisions. Companion to `AGENTS.md` (how to build)
> and `SKILL.md` (rules an agent must follow). Structure follows the
> `DESIGN.md` convention popularised by VoltAgent/awesome-claude-design and the
> design-skill format from bergside/awesome-design-skills + bergside/typeui.

## 1. Visual theme & atmosphere

Editorial academic. Warm limestone canvas, midnight ink type, Atlas emerald as
the action colour, brushed brass for emphasis. Generous white space, hairline
rules, zero-radius components. Photography is desaturated and colour-washed so
it never outshouts the typography. Calm, credible, high-contrast — a language
centre, not a startup landing page.

## 2. Colour palette & roles

| Token | Hex | Role |
|---|---|---|
| `--color-paper` | `#F7F4ED` | page canvas |
| `--color-surface` | `#FFFFFF` | cards, inputs |
| `--color-muted` | `#EFECE4` | quiet surfaces |
| `--color-ink` | `#0F172A` | primary text, dark bands |
| `--color-emerald` | `#0D5C46` | primary action, focus, links |
| `--color-brass` | `#B8863B` | eyebrow, underline, badge, accent |
| `--color-hairline` | `rgba(15,23,42,.10)` | 1px rules |

Legacy token names `cobalt`, `terracotta`, `aubergine` are aliases of emerald,
brass and ink. Do not introduce new accent hues.

## 3. Typography rules

Type scale (8pt baseline): `12 / 14 / 16 / 20 / 24 / 32 / 40 / 56 / 72`.

- Display: Bricolage Grotesque 700–800, `letter-spacing: -0.04em`, `line-height: 0.96`.
- Body: DM Sans 400/500, `line-height: 1.65`.
- Codes & prices: IBM Plex Mono, `tabular-nums`, no letter-spacing tricks.
- RTL: IBM Plex Sans Arabic (body) + Amiri (display), `line-height: 1.9`.
- CSS variables: `--text-xs … --text-display`, `--space-1 … --space-16`.
- Headlines must never be set below 32px on desktop. Eyebrows are mono 10.5px,
  `letter-spacing: .2em`, uppercase (`[dir=rtl]` reduces tracking to `.04em`).

## 4. Component styling

- **Buttons**: 0 radius. Primary = emerald bg + white text; accent = brass bg +
  ink text (white on brass fails AA). Ghost = 1px hairline. States: default,
  hover (`translate3d(0,-2px,0)`), focus-visible (2px emerald outline, 3px
  offset), active (no lift), disabled (opacity .4, pointer-events none).
- **Cards**: 1px hairline, no shadow. Programme cards use the photo *inside*
  the card as a 15%-opacity, multiply-blended backdrop with a paper gradient on
  the text side; serif title, price and "choisir le dossier" link below a hairline.
  The photo must depict the programme (writing photo for languages/SVT/Éco,
  equations photo for Maths/Physique-Chimie).
- **Inputs**: 1px hairline, emerald border on focus, 44px min height on touch.
- **FAQ / accordion**: full-width button row, 1px bottom rule, explicit
  `aria-expanded`, 44px+ tap area.
- **Badges**: mono uppercase, 9px, brass on aubergine or emerald tint.

## 5. Layout principles

- Shell: `max-width: 1440px`, gutter `clamp(1.25rem, 4vw, 4rem)`.
- Section padding: `clamp(5rem, 10vw, 9rem)`.
- 8pt spacing scale via `--space-*`; no arbitrary 13px/17px gaps.
- Hairline grid, visible rules, asymmetrical editorial columns.

## 6. Depth & elevation

Flat. No drop shadows, no gradients on surfaces. Only the scroll-linked hero
photo uses a paper gradient wash to protect headline contrast. Motion is
transform/opacity only.

## 7. Do's and don'ts

**Do** use semantic tokens, explicit states, 44px touch targets, `prefers-reduced-motion`,
logical properties (`ps-`, `pe-`, `ms-`, `me-`, `text-start`) for RTL.

**Don't** use low-contrast text, inconsistent spacing, new accent colours,
backdrop blur, WebGL, video, or layout-affecting animation.

## 8. Responsive behaviour

Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`. Below `md`: single column,
sticky booking CTA, every interactive element ≥44px. Arabic mirrors the ring
direction, book hinge, photo gradient and hero scroll direction.

## 9. Agent prompt guide

When adding a section: restate the intent, choose tokens before component code,
define states for every control, include empty/loading/error states, verify RTL,
verify reduced-motion, then run the QA checklist.

### QA checklist

- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` clean
- [ ] Contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text
- [ ] All controls ≥ 44×44px on mobile; focus-visible present
- [ ] No horizontal overflow at 390px in FR/AR/EN/DE
- [ ] No `Date.now()`, `Math.random()`, or window access during render
- [ ] Images use `next/image` with `sizes` and a stable aspect ratio
