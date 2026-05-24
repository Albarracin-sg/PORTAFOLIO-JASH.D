# Design: Dual Mode DÍA/NOCHE

## Technical Approach

Split the monolithic `App.tsx` into per-mode component trees orchestrated by `ModeContext`. DÍA and NOCHE share zero visual sections — they are independent layouts that happen to live in the same page. A `<html data-mode="dia|noche">` attribute unlocks both CSS-level theming and component-level branching.

## Architecture Decisions

### Decision: ModeContext over Redux/Zustand

| Option | Tradeoff | Decision |
|--------|----------|----------|
| useState in App.tsx | Simple but no persistence layer | — |
| **React Context + localStorage** | Zero deps, built-in SSR-safe, three lines of persistence | ✅ |
| Zustand | Overkill for a boolean toggle | — |

Context holds `{ mode: 'dia' | 'noche', toggle: () => void }`. Initialized from `localStorage`, defaults to `'dia'`.

### Decision: Separate hero components per mode

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Single HeroSection with branching | One file, but grows complex fast | — |
| **DiaHeroSection + NocheHeroSection** | Clean separation, easy to diff, each < 100 lines | ✅ |

DÍA hero: still image + name + bio text. NOCHE hero: video bg + emblem + quote (current). They share zero markup — forcing them into one component would violate the "completely different trees" constraint.

### Decision: Shared CarruselSection with mode-driven props

| Option | Tradeoff | Decision |
|--------|----------|----------|
| Two carrusel components | Duplicate carousel logic | — |
| **Single CarruselSection** | Accepts media array + mode, renders `<Carousel>` from shadcn/ui | ✅ |

Content arrays defined in `src/content/dia.ts` and `src/content/noche.ts`. The component detects mobile/desktop via `useMediaQuery` and adjusts `slidesToShow`.

### Decision: GSAP ticker fix

The current cleanup `gsap.ticker.remove(lenis.raf as gsap.TickerCallback)` creates a **new function reference** — the original anonymous callback from `gsap.ticker.add((time) => ...)` is never removed. Fix: store the callback in a ref.

```tsx
const tickerFn: gsap.TickerCallback = (time) => lenis.raf(time * 1000);
gsap.ticker.add(tickerFn);
// cleanup:
gsap.ticker.remove(tickerFn);  // same reference
```

## Component Tree

```
<ModeProvider>                          ← context + localStorage
  <ColorMutationBg />                    ← data-mode aware CSS
  <Navigation />                         ← has Sun/Moon toggle button
  {mode === 'dia' ? (
    <DiaHeroSection />                   ← photo + "Diana Paola Agudelo" + bio
    <AboutSection />                     ← dance journey bio
    <DiaCarruselSection />                ← 12 photos, clean layout
  ) : (
    <NocheHeroSection />                 ← video bg + emblem + Hesse quote
    <QuoteSection />                     ← Banksy quote, 50/50 split
    <NocheCarruselSection />              ← 7 videos, experimental layout
    <ManifestoSection />                  ← closing tagline + emblem
  )}
  <FooterSection />                      ← shared, subtle mode text changes
</ModeProvider>
```

## Data Flow

```
Navigation
  └─ onClick → ModeContext.toggle()
      ├─ setState(mode) → re-render App with new tree
      ├─ localStorage.setItem('jash-mode', mode)
      └─ document.documentElement.dataset.mode = mode

ModeContext (reads localStorage on mount → default 'dia')
  └─ provides { mode, toggle } to all descendants

CarruselSection reads mode + media array from content modules
  └─ <Carousel opts={{ slidesToShow: isMobile ? 1 : 3 }}>
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/context/ModeContext.tsx` | Create | React context + toggle + localStorage persistence |
| `src/content/dia.ts` | Create | DÍA media array (12 photo paths) + bio strings |
| `src/content/noche.ts` | Create | NOCHE media array (7 video paths) + quote strings |
| `src/sections/DiaHeroSection.tsx` | Create | Clean hero: photo, full name, tagline |
| `src/sections/NocheHeroSection.tsx` | Create | Extracted from App.tsx (current hero with video + emblem) |
| `src/sections/AboutSection.tsx` | Create | DÍA-only: dance journey bio |
| `src/sections/QuoteSection.tsx` | Create | Extracted from App.tsx (NOCHE-only) |
| `src/sections/ManifestoSection.tsx` | Create | Extracted from App.tsx (NOCHE-only) |
| `src/sections/FooterSection.tsx` | Create | Extracted from App.tsx, shared, mode-aware copy |
| `src/sections/CarruselSection.tsx` | Create | shadcn Carousel wrapper, responsive slides |
| `src/components/Navigation.tsx` | Create | Extracted + Sun/Moon toggle icon |
| `src/hooks/useSmoothScroll.ts` | Modify | Fix GSAP ticker leak (stored ref) |
| `src/index.css` | Modify | Add `[data-mode="dia"]` / `[data-mode="noche"]` selectors |
| `src/App.tsx` | Modify | Slim orchestrator (< 50 lines) |
| `src/main.tsx` | Modify | Wrap App with ModeProvider |
| Sections removed from App.tsx | Delete | ActiveWorksSection, LogisticsSection, PerformanceSection |

## Content / Asset Strategy

**Videos** (NOCHE): Compress all with ffmpeg before deploy — `-c:v libx264 -crf 28 -vf "scale=-2:720" -c:a aac -b:a 128k`. Target: total < 100MB from current 1.2GB. Store in `public/videos/noche/`.

**Photos** (DÍA): 12 JPG/JPEG files. Resize to 1200px width, convert to WebP for modern browsers. Store in `public/images/dia/`.

Content arrays in TypeScript modules (`src/content/`) map file paths to media metadata. No runtime discovery — static imports.

## Responsive Strategy

- Carousel: 1 slide on mobile (< 768px), 2 on tablet (768-1024), 3 on desktop. Detected via `useMediaQuery` hook (already in codebase as `use-mobile.ts`, extend it).
- Layout breaks at `md:` breakpoint (768px). DÍA hero stacks photo above text on mobile. NOCHE hero keeps video filling 100dvh with centered overlay text.
- Font sizing uses `clamp()` as existing pattern.

## Testing Strategy

No test runner available. Manual verification per mode:

| Check | Method |
|-------|--------|
| Toggle switches DÍA ↔ NOCHE smoothly | Visual + localStorage key check |
| DÍA renders Hero → About → PhotoCarrusel → Footer | Visual inspection |
| NOCHE renders Hero → Quote → VideoCarrusel → Manifesto → Footer | Visual inspection |
| Carrusel arrows work on mobile + desktop | Touch + click testing |
| Refresh preserves mode | localStorage inspection |
| GSAP no console errors about ticker | DevTools console |
