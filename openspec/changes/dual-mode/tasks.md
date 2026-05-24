# Tasks: Dual Mode DÍA/NOCHE

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 900-1100 |
| 400-line budget risk | High |
| Chained PRs recommended | No |
| Suggested split | Single PR (size:exception) |
| Delivery strategy | exception-ok |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: size-exception
400-line budget risk: High

## Phase 1: Context & Content Foundation

- [x] 1.1 Create `src/context/ModeContext.tsx` — React context + toggle + localStorage sync + `data-mode` on `<html>`
- [x] 1.2 Create `src/content/dia.ts` — export photo paths (×12), bio strings for DÍA mode
- [x] 1.3 Create `src/content/noche.ts` — export video paths (×7), quote/manifesto strings for NOCHE mode
- [x] 1.4 Create `src/components/ModeToggle.tsx` — Sun/Moon icon button reading ModeContext
- [x] 1.5 Modify `src/tailwind.config.js` — extend colors for DÍA mode (clean whites, muted tones)
- [x] 1.6 Modify `src/index.css` — add `[data-mode="dia"]` / `[data-mode="noche"]` CSS custom properties

## Phase 2: Section Extraction (NOCHE — reuses current code)

- [x] 2.1 Create `src/sections/NocheHeroSection.tsx` — extract lines 169–262 from App.tsx (video bg + emblem + Hesse quote)
- [x] 2.2 Create `src/sections/NocheQuoteSection.tsx` — extract lines 267–324 from App.tsx (Banksy quote)
- [x] 2.3 Create `src/sections/NocheManifestoSection.tsx` — extract lines 688–720 from App.tsx (closing emblem + tagline)
- [x] 2.4 Create `src/sections/NocheCarruselSection.tsx` — carrusel wrapping shadcn Carousel with 7 noche videos
- [x] 2.5 Create `src/sections/FooterSection.tsx` — extract lines 726–843 from App.tsx, add mode-aware copy

## Phase 3: New DÍA Sections

- [x] 3.1 Create `src/sections/DiaHeroSection.tsx` — photo + full name + professional bio tagline, clean light aesthetic
- [x] 3.2 Create `src/sections/DiaAboutSection.tsx` — dance journey bio (DÍA-only)
- [x] 3.3 Create `src/sections/DiaCarruselSection.tsx` — carrusel wrapping shadcn Carousel with 12 photos

## Phase 4: Wiring & GSAP Fix

- [x] 4.1 Modify `src/hooks/useSmoothScroll.ts` — store GSAP ticker callback in ref to fix leak (lines 21–28)
- [x] 4.2 Modify `src/App.tsx` — slim to ~40 lines: import ModeContext, conditionally render DÍA vs NOCHE trees
- [x] 4.3 Modify `src/main.tsx` — wrap `<App>` with `<ModeProvider>`
- [x] 4.4 Delete `src/pages/Home.tsx` — dead boilerplate, no longer referenced
- [x] 4.5 Remove inline `ActiveWorksSection`, `LogisticsSection`, `PerformanceSection` from App.tsx

## Phase 5: Verification

- [ ] 5.1 Manual: toggle switches DÍA ↔ NOCHE smoothly, localStorage persists on refresh
- [ ] 5.2 Manual: DÍA renders Hero → About → PhotoCarrusel → Footer
- [ ] 5.3 Manual: NOCHE renders Hero → Quote → VideoCarrusel → Manifesto → Footer
- [ ] 5.4 Manual: carrusel arrows work on mobile + desktop, GSAP no console errors
- [ ] 5.5 Manual: `git diff` confirms no leftover inline sections in App.tsx
