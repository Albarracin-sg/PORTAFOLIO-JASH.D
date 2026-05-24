import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import { useMode } from '../context/ModeContext';

export default function FloatingToggle() {
  const [show, setShow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const upRef = useRef<HTMLButtonElement>(null);
  const modeRef = useRef<HTMLButtonElement>(null);
  const { mode, toggleMode } = useMode();
  const isDia = mode === 'dia';

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.3);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGSAP(() => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, { scale: show ? 1 : 0, opacity: show ? 1 : 0, duration: 0.4, ease: 'back.out(2)' });
  }, [show]);

  // Animate options spreading out
  useGSAP(() => {
    const targets = [upRef.current, modeRef.current].filter(Boolean);
    if (menuOpen) {
      gsap.fromTo(targets, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.05, ease: 'back.out(2)' });
    } else {
      gsap.to(targets, { opacity: 0, scale: 0, duration: 0.2 });
    }
  }, [menuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleModeToggle = () => {
    toggleMode();
    setMenuOpen(false);
  };

  const handleFabClick = () => setMenuOpen(!menuOpen);

  // Close on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.fab-group')) setMenuOpen(false);
    };
    document.addEventListener('click', close, { passive: true });
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  const accentColor = isDia ? 'bg-dia-text text-dia-bg' : 'bg-jash-cream text-black';
  const ringColor = isDia ? 'border-dia-text/20' : 'border-white/20';

  return (
    <div className="fab-group fixed bottom-6 right-6 z-50">
      {/* Options container — positioned around the center */}
      <div className="relative w-12 h-12">
        {/* Arrow up — arc upper */}
        <button
          ref={upRef}
          onClick={scrollToTop}
          aria-label="Subir"
          style={{ opacity: 0, scale: 0 }}
          className={`absolute -left-14 -top-8 w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-colors duration-300 border ${ringColor} ${accentColor}`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        {/* Mode toggle — arc lower-left */}
        <button
          ref={modeRef}
          onClick={handleModeToggle}
          aria-label={isDia ? 'Cambiar a JASH.D' : 'Cambiar a Diana Paola'}
          style={{ opacity: 0, scale: 0 }}
          className={`absolute -left-20 top-1 w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-colors duration-300 border ${ringColor} ${accentColor}`}
        >
          {isDia ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        {/* Main button */}
        <button
          ref={btnRef}
          onClick={handleFabClick}
          aria-label="Menú"
          style={{ transform: 'scale(0)', opacity: 0 }}
          className={`absolute inset-0 w-12 h-12 rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300 z-10 ${accentColor}`}
        >
          <span className={`text-lg font-light ${menuOpen ? 'rotate-45' : ''} transition-transform duration-300`}>
            +
          </span>
        </button>
      </div>
    </div>
  );
}
