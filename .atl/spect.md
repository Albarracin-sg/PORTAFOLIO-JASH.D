# PORTAFOLIO-JASH.D — Spect / Contexto Persistente

## Stack

- **Build**: Vite 7 + React 19 + TypeScript 5.9
- **CSS**: Tailwind 3.4 + shadcn/ui (New York, sin usar)
- **Animación**: GSAP 3.15 + ScrollTrigger + Lenis
- **Iconos**: Lucide React
- **Form**: react-hook-form + zod 4
- **Package**: bun + npm

## Qué es

Landing page / portfolio artístico de **Diana Agudelo** (JASH.D). One-page con scroll que fusiona danza, psicología y música. "Portal de la Psique".

## Arquitectura actual

```
src/
├── App.tsx           ← 844 líneas, 11 secciones inline
├── main.tsx          ← Entry point (React.StrictMode)
├── index.css         ← TAN Pearl font, noise texture, CSS vars
├── components/
│   ├── JashdEmblem.tsx   ← SVG emblema (red geométrica + Ψ + clave de fa)
│   └── ui/               ← shadcn components (sin usar)
├── hooks/
│   ├── useSmoothScroll.ts  ← Lenis + GSAP ScrollTrigger
│   └── use-mobile.ts
├── lib/
│   └── utils.ts       ← cn() helper
└── pages/
    └── Home.tsx       ← boilerplate template (NO usado)
```

### Las 11 secciones (App.tsx)

1. **ColorMutationBg** — gradiente animado que muta con scroll (negro→azul→verde→púrpura→naranja→dorado)
2. **Navigation** — nav fijo que aparece al scrollear, hamburger menu, links a #filosofia #obra #contacto
3. **HeroSection** — video bg + "DIANA AGUDELO" + emblema + quote Hesse + scroll indicator
4. **QuoteSection** — split: video izq / quote Banksy der
5. **AboutSection** — "Sobre Mí", manifiesto sobre ansiedad y depresión transmutado en arte
6. **VideoShowcaseSection** — showcase escala de grises
7. **ActiveWorksSection** — obra activa "Pulso - Carne - Pausa" con bg image
8. **LogisticsSection** — grid 3 proyectos: TIEMBLA, TEJIDX FUTURX, TRASMIGRACIÓN
9. **PerformanceSection** — 3 cards circulares: CUERPO CREPITANTE, META-MORFO, PULSO-CARNE-PAUSA
10. **ManifestoSection** — cierre: "Otorgándole orden al caos y voz al silencio"
11. **FooterSection** — logo + contacto + redes + form (`mailto:`)

## Paleta custom (tailwind)

`black`, `deepblue`, `greengrey`, `gold`, `purple`, `green`, `red`, `orange`, `cream`, `crimson`, `formbg`

## Observaciones / Deuda técnica

- [ ] App.tsx 844 líneas — refactor a componentes modulares
- [ ] Home.tsx es boilerplate muerto (nadie lo usa)
- [ ] react-router instalado pero sin uso
- [ ] Form con `mailto:` — sin backend ni API
- [ ] shadcn/ui instalado (40+ componentes) sin usar
- [ ] GSAP ticker potencial memory leak (lenis.raf bound sin cleanup)
- [ ] Assets video/imagen referenciados pero no existen en repo
- [ ] public/ vacío

## Assets extraídos

De `docs/wetransfer_...zip` (zip truncado, extraído raw):

| Archivo | Tamaño | Tipo |
|---------|--------|------|
| `docs/extracted/67112881_2297029040411539_6525040558056931328_n.jpg` | ~53 KB | Foto |
| `docs/extracted/C0010.MP4` | ~108 MB | Video |
| `docs/extracted/C0021.MP4` | ~247 MB | Video |
| `docs/extracted/C0023.MP4` | ~157 MB | Video |
| `docs/extracted/C0029.MP4` | ~806 MB | Video |

Los MP4 son de cámara (footage videoarte/danza). Pendiente: clasificar qué va dónde.

## Tareas pendientes

(acá vamos a poner lo que necesitamos hacer)

--- 

_Creado: 2026-05-24 — Editar este archivo para mantener contexto entre sesiones_
