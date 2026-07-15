# Second Sight Technologies Design System

## Overview

“Precision Lens” combines the atmosphere of a sunlit optical workshop with the order of a calibration sheet. The site is bright, tactile, and exact: large condensed type, warm paper, fine rules, registration marks, and a single interactive lens turn technical craft into a recognizable identity.

## Color

The color strategy is committed. Warm ivory and near-navy form the base, cobalt is the identity color, coral is used for signals and actions, and cyan appears only as a chromatic lens effect.

| Role | Token | Value |
|---|---|---|
| Page | `--color-paper` | `oklch(0.97 0.012 82)` |
| Ink | `--color-ink` | `oklch(0.22 0.035 252)` |
| Primary | `--color-cobalt` | `oklch(0.55 0.22 260)` |
| Signal | `--color-coral` | `oklch(0.66 0.22 30)` |
| Lens | `--color-cyan` | `oklch(0.78 0.13 215)` |
| Soft surface | `--color-paper-deep` | `oklch(0.93 0.018 82)` |
| Rule | `--color-rule` | `oklch(0.76 0.025 252)` |
| Success | `--color-success` | `oklch(0.47 0.12 155)` |
| Error | `--color-error` | `oklch(0.52 0.18 28)` |

Avoid pure black, pure white, gradient text, and decorative transparency outside the bounded lens treatment.

## Typography

- Display: League Gothic, weight 400. Use for the hero, section numerals, and short display phrases.
- Body and interface: Atkinson Hyperlegible Next, weights 400–700.
- Body copy is at least 1rem with a 1.5 line-height and a maximum measure of 68 characters.
- Display type uses fluid `clamp()` sizing, tight line-height, and careful optical alignment. All-caps is reserved for display type and short labels.
- Use balanced headings, pretty-wrapped body text, tabular numerals for project coordinates, and visible fallback fonts through `next/font`.

## Layout

- Mobile-first, with 4px-based semantic spacing and three main composition stages around 48rem and 68.75rem.
- The page grid is visible as fine rules and registration marks but never reduces text contrast.
- The hero is stacked on narrow screens and becomes an asymmetric copy/image split on wide screens.
- Selected Work is a stacked sequence on mobile and a numbered index beside a sticky changing preview on desktop.
- Sections use varied vertical rhythm, deliberate full-bleed rules, and sharp geometry. Do not place every section in a rounded container.

## Components

### Optical mark

A code-native SVG built from a lens circle, crosshair, and registration ticks. It must remain legible at favicon and navigation sizes.

### Buttons and links

Primary actions use cobalt or coral with sharp corners, a clear directional arrow, and at least a 44px target. Secondary links use ink, a fine rule, and motion that works identically for focus and hover.

### Project index

Numbered rows expose title, category, platform, and concise problem statement. Focus and hover update a single sticky preview; mobile renders each preview inline. The list is not a grid of identical cards.

### Inquiry form

Labels remain visible. Fields use paper surfaces, full borders, direct error copy, and a strong focus ring. Loading, success, validation, delivery failure, and spam rejection are designed states, announced through an ARIA live region.

## Imagery

The hero uses one decisive, text-free image of a bright workshop table with optical instruments, drafting tools, paper, and warm daylight. Code-native grid, lens, and calibration overlays sit above it. Project media must use synthetic demo data or public-safe assets only.

## Motion

Use `cubic-bezier(0.16, 1, 0.3, 1)` for entrances and `cubic-bezier(0.65, 0, 0.35, 1)` for reversible state changes. Keep state changes between 200–300ms and the coordinated hero reveal between 500–800ms. Animate transform and opacity for structural movement; keep lens filters isolated and bounded. Reduced-motion mode removes spatial movement and preserves only immediate state feedback.

## References

- A sunlit optical workbench for atmosphere and material.
- Braun-era technical manuals for plainspoken precision.
- Swiss calibration sheets for type, rules, numbering, and layout discipline.
