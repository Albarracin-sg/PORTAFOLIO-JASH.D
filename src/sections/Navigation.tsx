import { useEffect, useRef, useState } from 'react';
import { useMode } from '../context/ModeContext';
import ModeToggle from '../components/ModeToggle';

const navItems = [
  { label: 'Filosofía', id: 'filosofia' },
  { label: 'Obra', id: 'obra' },
  { label: 'Contacto', id: 'contacto' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { mode } = useMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isNoche = mode === 'noche';

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center justify-between transition-all duration-500 ${
          isNoche
            ? 'bg-black/85 backdrop-blur-xl'
            : 'bg-white/85 backdrop-blur-xl'
        }`}
      >
        <div className="w-full max-w-[1200px] mx-auto px-[clamp(1rem,4vw,3rem)] flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`font-display text-[1rem] uppercase tracking-[0.15em] transition-colors ${
              isNoche ? 'text-jash-cream hover:text-jash-gold' : 'text-dia-text hover:text-dia-accent'
            }`}
          >
            JASH.D
          </button>

          {/* Desktop links + ModeToggle */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`font-body text-[0.75rem] uppercase tracking-[0.12em] transition-colors duration-300 ${
                  isNoche ? 'text-jash-cream/55 hover:text-jash-cream' : 'text-dia-text/55 hover:text-dia-text'
                }`}
              >
                {item.label}
              </button>
            ))}
            <ModeToggle />
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] w-6"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span className={`block h-[2px] transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''} ${isNoche ? 'bg-jash-cream' : 'bg-dia-text'}`} />
            <span className={`block h-[2px] transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''} ${isNoche ? 'bg-jash-cream' : 'bg-dia-text'}`} />
            <span className={`block h-[2px] transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''} ${isNoche ? 'bg-jash-cream' : 'bg-dia-text'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 md:hidden ${isNoche ? 'bg-black' : 'bg-white'}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`font-display text-[2rem] transition-colors ${
                isNoche ? 'text-jash-cream hover:text-jash-gold' : 'text-dia-text hover:text-dia-accent'
              }`}
            >
              {item.label}
            </button>
          ))}
          <ModeToggle />
        </div>
      )}
    </>
  );
}
