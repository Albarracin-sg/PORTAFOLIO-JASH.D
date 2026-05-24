import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUp } from 'lucide-react';
import { useMode } from '../context/ModeContext';

export default function FloatingToggle() {
  const [show, setShow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { mode, toggleMode } = useMode();
  const isDia = mode === 'dia';

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.3);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGSAP(() => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      scale: show ? 1 : 0,
      opacity: show ? 1 : 0,
      duration: 0.4,
      ease: 'back.out(2)',
    });
  }, [show]);

  useGSAP(() => {
    if (!menuRef.current) return;
    if (menuOpen) {
      gsap.fromTo(menuRef.current,
        { opacity: 0, y: 10, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: 'power2.out' }
      );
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

  // Close menu on outside click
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
  const hoverColor = isDia ? 'hover:bg-dia-accent hover:text-white' : 'hover:bg-jash-gold hover:text-black';

  return (
    <div className="fab-group fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Menu options */}
      {menuOpen && (
        <div ref={menuRef} className="flex flex-col items-stretch gap-2">
          <button
            onClick={scrollToTop}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-[0.7rem] uppercase tracking-[0.15em] font-medium backdrop-blur-xl transition-all duration-300 ${accentColor} ${hoverColor} shadow-xl`}
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Subir
          </button>
          <button
            onClick={handleModeToggle}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-[0.7rem] uppercase tracking-[0.15em] font-medium backdrop-blur-xl transition-all duration-300 ${accentColor} ${hoverColor} shadow-xl`}
          >
            <span className="w-3.5 h-3.5 rounded-full border border-current flex items-center justify-center text-[0.4rem]">↻</span>
            {isDia ? 'JASH.D' : 'DÍA'}
          </button>
        </div>
      )}

      {/* FAB button */}
      <button
        ref={btnRef}
        onClick={handleFabClick}
        aria-label="Menu flotante"
        className={`w-12 h-12 rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300 ${accentColor}`}
        style={{
          transform: 'scale(0)',
          opacity: 0,
          boxShadow: isDia
            ? '0 4px 20px rgba(0,0,0,0.15)'
            : '0 4px 20px rgba(240,237,230,0.15)',
        }}
      >
        <span className={`text-sm font-medium ${menuOpen ? 'rotate-45' : ''} transition-transform duration-300`}>
          +
        </span>
      </button>
    </div>
  );
}
