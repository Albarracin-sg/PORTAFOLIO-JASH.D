# 🌗 Portafolio Dual: Diana Paola Agudelo / JASH.D

> "Otorgándole orden al caos y voz al silencio."

Este proyecto no es un simple portafolio; es una experiencia inmersiva que explora la dualidad entre la identidad profesional y el alter ego artístico. A través de un sistema de **Modo Dual**, el usuario navega entre dos mundos que coexisten en una misma estructura técnica pero divergen en su esencia visual y narrativa.

---

## 🎭 La Dualidad: DÍA vs NOCHE

El corazón de esta aplicación es su sistema de identidades conmutables. No es un "modo oscuro" tradicional, es un cambio total de arquitectura visual y contenido.

### ☀️ Modo DÍA (Diana Paola Agudelo)
**Perfil:** Estudiante de Danza / Bailarina Profesional.
- **Estética:** Limpia, minimalista, enfocada en la claridad y el movimiento orgánico.
- **Contenido:** Bio profesional, carrusel de fotografías de procesos, y una colección de poesías ("Un gato solitario", "Camino oscuro", "Memoria") que exploran el tiempo y la existencia.
- **Color:** Paleta clara, acentos azules (esperanza, cielo, océano).

### 🌙 Modo NOCHE (JASH.D)
**Perfil:** Alter ego artístico / Sombra / Psique.
- **Estética:** Experimental, visceral, inspirada en lo fragmentado y lo crudo.
- **Contenido:** Manifesto artístico, carrusel de obras en video, citas de Hermann Hesse (*Demian*) y Banksy. Se enfoca en la "Batalla contra la Bestia" y la destrucción del mundo para nacer.
- **Color:** Oscuro, contrastes altos, estética de "fragmentación".

---

## 🚀 Stack Técnico (High-End)

Para lograr una experiencia tan fluida y emocional, usamos herramientas de vanguardia:

- **Core:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite 7](https://vite.dev/).
- **Animaciones:** [GSAP](https://gsap.com/) para secuencias de entrada y micro-interacciones.
- **Smooth Scroll:** [Lenis](https://lenis.darkroom.engineering/) para una navegación suave como la seda.
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) con un sistema de variables dinámicas vía `data-mode`.
- **Componentes UI:** [shadcn/ui](https://ui.shadcn.com/) (basado en Radix UI) para una accesibilidad impecable.
- **Gestión de Estado:** Context API para la persistencia de la identidad (localStorage).

---

## 🏗️ Arquitectura y Estructura

El proyecto está diseñado siguiendo principios de modularidad y limpieza:

```text
src/
├── context/          # ModeContext: El cerebro que maneja la dualidad DÍA/NOCHE.
├── sections/         # Componentes atómicos (Hero, About, Carrusel, etc.) extraídos para mantenibilidad.
├── content/          # La "fuente de la verdad" para los textos y assets de cada modo.
├── hooks/            # Hooks personalizados (useSmoothScroll, use-mobile).
├── lib/              # Utilidades de configuración (Tailwind merge, etc.).
└── components/ui/    # Componentes de UI altamente reutilizables.
```

### 🧠 El Sistema de Modos
El switch Sol/Luna en la navegación no solo cambia colores; inyecta un atributo `data-mode` en el `<html>`. Esto permite que:
1. El CSS cambie sus variables globales (colores, fuentes).
2. Los componentes de React decidan qué contenido (poesías vs manifiestos) o assets (fotos vs videos) renderizar de forma condicional.

---

## 🛠️ Instalación y Desarrollo

¿Querés correr esta locura en tu máquina? Dale así:

1. **Cloná el repo:**
   ```bash
   git clone [url-del-repo]
   ```

2. **Instalá las dependencias:**
   ```bash
   npm install # o bun install si sos de los modernos
   ```

3. **Corré el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

---

## 🎨 Filosofía del Proyecto

Este portafolio aplica el concepto de **Screaming Architecture**: al ver las carpetas, sabés de qué trata el proyecto. Es un equilibrio entre la psicología, la danza y la música, reflejando que "quien quiera nacer, tiene que destruir un mundo".

---
**Desarrollado con pasión por [Diana Paola Agudelo / JASH.D] & IA.**
