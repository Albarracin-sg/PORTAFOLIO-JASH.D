'use client';

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { useMode } from '../context/ModeContext';

// ─── Configuración del arco ───────────────────────────────────────────────────
const ARC_RADIUS  = 80;   // px — distancia del centro del botón principal a cada opción
const MAIN_HALF   = 26;   // mitad de 52px  (botón principal)
const OPT_HALF    = 20;   // mitad de 40px  (botones secundarios)

// Calcula left/top para centrar un botón en un punto del arco
// anchor = (0,0) → bottom-right del contenedor w-0 h-0
const arcStyle = (angleDeg: number): React.CSSProperties => {
  const rad = (angleDeg * Math.PI) / 180;
  const x   =  Math.cos(rad) * ARC_RADIUS; // negativo → izquierda ✓
  const y   = -Math.sin(rad) * ARC_RADIUS; // negativo → arriba   ✓ (CSS top crece hacia abajo)
  return {
    position: 'absolute',
    left: x - OPT_HALF,
    top:  y - OPT_HALF,
  };
};

// ─── Componente ───────────────────────────────────────────────────────────────
export default function FloatingToggle() {
  const [show, setShow]       = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const btnRef  = useRef<HTMLButtonElement>(null);
  const upRef   = useRef<HTMLButtonElement>(null);
  const modeRef = useRef<HTMLButtonElement>(null);

  const { mode, toggleMode } = useMode();
  const isDia = mode === 'dia';

  // Mostrar/ocultar FAB según scroll
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.3);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Animación de entrada/salida del FAB principal
  useGSAP(() => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      scale:   show ? 1 : 0,
      opacity: show ? 1 : 0,
      duration: 0.4,
      ease: 'back.out(2)',
    });
  }, [show]);

  // Animación de las opciones en arco
  useGSAP(() => {
    const targets = [upRef.current, modeRef.current].filter(Boolean);
    if (menuOpen) {
      gsap.fromTo(
        targets,
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.35, stagger: 0.06, ease: 'back.out(2.2)' }
      );
    } else {
      gsap.to(targets, {
        opacity: 0,
        scale: 0,
        duration: 0.2,
        stagger: 0.04,
        ease: 'power2.in',
      });
    }
  }, [menuOpen]);

  // Cerrar al hacer click fuera
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.fab-group')) setMenuOpen(false);
    };
    document.addEventListener('click', close, { passive: true });
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleModeToggle = () => {
    toggleMode();
    setMenuOpen(false);
  };

  // ─── Estilos según modo ──────────────────────────────────────────────────────
  const btnBase    = isDia
    ? 'bg-dia-text text-dia-bg border-dia-text/20'
    : 'bg-jash-cream text-black border-white/15';

  const shadowBase = 'shadow-[0_4px_24px_rgba(0,0,0,0.18)]';

  return (
    // Contenedor ancla: w-0 h-0 → punto en el espacio.
    // Hijos posicionados con `position: absolute` desde ese punto.
    // Botón principal centrado con left/top = -MAIN_HALF.
    // Opciones con arcStyle(angleDeg).
    <div
      className="fab-group fixed bottom-10 right-10 z-50 w-0 h-0"
      role="region"
      aria-label="Menú flotante"
    >
      {/* ── Opción: Subir al inicio ── */}
      <button
        ref={upRef}
        onClick={scrollToTop}
        aria-label="Volver al inicio"
        style={{ ...arcStyle(110), opacity: 0, scale: 0 }}
        className={`
          w-10 h-10 rounded-full border flex items-center justify-center
          transition-colors duration-200 ${shadowBase} ${btnBase}
        `}
      >
        <ArrowUp className="w-4 h-4" strokeWidth={1.8} />
      </button>

      {/* ── Opción: Cambiar modo ── */}
      <button
        ref={modeRef}
        onClick={handleModeToggle}
        aria-label={isDia ? 'Cambiar a modo JASH.D' : 'Cambiar a modo Diana Paola'}
        style={{ ...arcStyle(160), opacity: 0, scale: 0 }}
        className={`
          w-10 h-10 rounded-full border flex items-center justify-center
          transition-colors duration-200 ${shadowBase} ${btnBase}
        `}
      >
        {isDia
          ? <Moon className="w-4 h-4" strokeWidth={1.8} />
          : <Sun  className="w-4 h-4" strokeWidth={1.8} />
        }
      </button>

      {/* ── Botón principal (FAB) ── */}
      <button
        ref={btnRef}
        onClick={() => setMenuOpen(prev => !prev)}
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        style={{
          position: 'absolute',
          left: -MAIN_HALF,
          top:  -MAIN_HALF,
          transform: 'scale(0)',
          opacity: 0,
        }}
        className={`
          w-[52px] h-[52px] rounded-full border z-10
          flex items-center justify-center
          transition-colors duration-200 ${shadowBase} ${btnBase}
        `}
      >
        <span
          className="flex items-center justify-center w-full h-full select-none"
          style={{
            transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1)',
            transform: menuOpen ? 'rotate(45deg)' : 'rotate(0deg)',
          }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>
    </div>
  );
}