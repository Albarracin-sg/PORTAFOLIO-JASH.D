# Proposal: Modo Dual DÍA/NOCHE

## Intent

La clienta (Diana Agudelo) quiere dos caras del mismo portafolio: **DÍA** (default) = perfil profesional limpio (Diana Paola Agudelo), **NOCHE** = alter ego artístico JASH.D (estética actual oscura/psique). Un toggle Sol/Luna en la nav permite switchear entre ambas identidades sin recargar. DÍA y NOCHE no son simples themes — son estructuras visuales diferentes que pueden cambiar componentes enteros.

## Scope

### In Scope
- Sistema de modo dual (ModeContext + toggle navegación)
- Hero diferenciado por modo (video/logo/title/texto distinto)
- About diferenciado por modo (DÍA bio profesional vs NOCHE manifesto artístico)
- Carrusels en AMBOS modos (contenido real de `docs/extracted/`, estilos por modo)
- Quote + Manifesto sections → NOCHE-only
- Footer compartido
- Responsive: carrusels se adaptan al espacio disponible (mobile + PC)
- Extracción de secciones inline de `App.tsx` a `src/sections/*.tsx`
- Compresión de videos (502MB C0029.MP4 es deploy-killer)
- Fix GSAP ticker leak en `useSmoothScroll`

### Out of Scope
- Routing (sigue siendo one-page)
- Backend o API (form mailto se mantiene)
- Nuevo sistema de build o despliegue
- Autenticación o multi-idioma
- Modo oscuro/claro nativo (es branding, no tema)

⚠️ IMPORTANTE: DÍA y NOCHE no son solo themes. Son modos con estructura visual diferente — pueden cambiar componentes enteros (no solo colores). DÍA = diseño normal/limpio/profesional. NOCHE = diseño experimental/artístico/loco.

## Capabilities

### New Capabilities
- `dual-mode-toggle`: Contexto React + botón Sol/Luna en nav. Persiste preferencia en `localStorage`.
- `carrusel`: Componente con `<Carousel>` de shadcn/ui (embla-carousel-react, ya instalado). Adaptable al espacio disponible, estilos por modo vía `data-mode`.
- `section-module`: Extracción de secciones de App.tsx a archivos individuales en `src/sections/`.

### Modified Capabilities
- None (no existing specs to modify)

## Approach

```
src/
├── context/ModeContext.tsx    ← createContext + useReducer + localStorage
├── sections/                  ← extracted from App.tsx
│   ├── HeroSection.tsx        ← DÍA/NOCHE content switching
│   ├── AboutSection.tsx       ← DÍA bio / NOCHE manifesto
│   ├── QuoteSection.tsx       ← NOCHE-only
│   ├── ManifestoSection.tsx   ← NOCHE-only
│   ├── FooterSection.tsx      ← shared
│   └── CarruselSection.tsx    ← shared, shadcn Carousel
├── hooks/useSmoothScroll.ts   ← fix GSAP cleanup
└── App.tsx                    ← wraps ModeProvider, slim orchestrator
```

⚠️ DÍA y NOCHE no comparten misma estructura visual — cada modo define sus propios componentes y layout. `data-mode="dia"|"noche"` en `<html>` controla estilos pero los componentes pueden renderizar árboles completamente distintos según el modo.

CSS custom properties en `index.css` + `data-mode="dia"|"noche"` en `<html>`.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/App.tsx` | Modified | Slim orchestrator, ModeProvider wrapper |
| `src/context/ModeContext.tsx` | **New** | createContext + toggle + persist |
| `src/sections/HeroSection.tsx` | **New** | Extracted + DÍA/NOCHE content |
| `src/sections/AboutSection.tsx` | **New** | Extracted + DÍA bio |
| `src/sections/CarruselSection.tsx` | **New** | shadcn Carousel, responsive |
| `src/sections/QuoteSection.tsx` | **New** | NOCHE-only extracted |
| `src/sections/ManifestoSection.tsx` | **New** | NOCHE-only extracted |
| `src/sections/FooterSection.tsx` | **New** | Extracted, shared |
| `src/hooks/useSmoothScroll.ts` | Modified | Fix GSAP ticker cleanup |
| `src/index.css` | Modified | CSS vars for DÍA/NOCHE |
| `src/components/Navigation.tsx` | **New** | Toggle Sun/Moon icon |
| `public/videos/*.mp4` | Modified | Compressed from 1.2GB total |
| `App.tsx` inline sections | Removed | Original sections deleted |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Videos 1.2GB total → deploy fail | High | Compress with ffmpeg (-crf 28, 720p, h264) |
| GSAP ticker leak causes stutter | Medium | Fix cleanup in useSmoothScroll first |
| No test suite → regressions | Medium | Manual review + visual diff per mode |
| localStorage race on first render | Low | Default to DÍA, hydrate after mount |

## Rollback Plan

- **Git revert**: `git revert HEAD` si el toggle rompe funcionalidad existente
- **Graceful fallback**: Si `modeContext` falla, `data-mode` default = `"dia"` (modo profesional)
- **Sections refactor**: Si extraer secciones causa issues, revertir a App.tsx original y mantener solo el context provider

## Dependencies

- `embla-carousel-react` (ya instalado vía shadcn)
- `ffmpeg` para compresión de videos
- `react` 19 (no hay breaking changes esperados)

## Success Criteria

- [ ] Toggle Sol/Luna en nav cambia visualmente DÍA ↔ NOCHE sin recargar
- [ ] DÍA mode: Hero muestra "Diana Paola Agudelo — Estudiante de Danza", bio profesional
- [ ] NOCHE mode: Hero actual (JASH.D + Hesse quote + dark), manifesto + quote visibles
- [ ] Carrusels funcionales en ambos modos, responsive (mobile + PC)
- [ ] Videos comprimidos, deploy-ready (total < 100MB)
- [ ] Secciones extraídas de App.tsx, App.tsx < 50 líneas
- [ ] Sin leaks de memoria en scroll (GSAP cleanup verificado)
- [ ] navegación fluida + animaciones GSAP funcionan en ambos modos
