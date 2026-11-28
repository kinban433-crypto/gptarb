---
name: gptarb-design-system
description: Apply the GPTARB visual system when writing or refactoring UI in this project.
license: MIT
---

# GPTARB Design Skill

## Mission

Keep every screen in the GPTARB language-centre site on-system: limestone
canvas, midnight ink, Atlas emerald action colour, brushed brass emphasis,
editorial typography, accessible by default.

## Foundations

- Read `DESIGN.md` for token values and rationale. Never invent a new accent.
- Type scale: 12/14/16/20/24/32/40/56/72 on an 8pt baseline (`--space-*`).
- Display: Bricolage Grotesque 700–800, tracking `-0.04em`.
- Body: DM Sans. Mono (IBM Plex Mono) for codes, prices and eyebrows.
- RTL: IBM Plex Sans Arabic + Amiri; use logical properties, never `left/right`.

## Component rules

- Buttons: 0 radius, explicit hover/focus-visible/active/disabled, ≥44px touch.
- Primary = emerald + white; accent = brass + ink; ghost = hairline border.
- Cards: white, 1px hairline, no shadow, fixed aspect-ratio image frames.
- Inputs: hairline border, emerald focus, 44px min height.
- Feedback states (empty, loading, error) must be designed, not improvised.

## Accessibility (WCAG 2.2 AA)

- Keyboard-first; visible focus on every interactive element.
- Semantic HTML before ARIA; labels must make sense out of context.
- 44px+ touch targets; reduced-motion disables auto-spin/parallax.
- Body text ≥4.5:1, large text ≥3:1 on every surface.

## Do

- Anchor rules to a token, threshold or example.
- Preserve hierarchy and spacing rhythm.
- Test RTL and 390px width before calling a section done.

## Don't

- No low-contrast copy, ambiguous labels, arbitrary spacing, blur, WebGL, video.
- No layout-affecting animation — transform/opacity only.

## Quality gates

1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm run build`
4. Playwright: FR/AR/EN/DE at 1440×900 and 390×844, zero overflow/console errors.
