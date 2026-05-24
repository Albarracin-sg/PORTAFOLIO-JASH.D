import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMode } from './context/ModeContext';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navigation from './sections/Navigation';
import FloatingToggle from './components/FloatingToggle';
import NocheHeroSection from './sections/NocheHeroSection';
import NocheAboutSection from './sections/NocheAboutSection';
import NocheQuoteSection from './sections/NocheQuoteSection';
import NocheCarruselSection from './sections/NocheCarruselSection';
import NocheFragmentosSection from './sections/NocheFragmentosSection';
import NocheManifestoSection from './sections/NocheManifestoSection';
import DiaHeroSection from './sections/DiaHeroSection';
import DiaAboutSection from './sections/DiaAboutSection';
import DiaCarruselSection from './sections/DiaCarruselSection';
import DiaPoetrySection from './sections/DiaPoetrySection';
import DiaFilosofiaSection from './sections/DiaFilosofiaSection';
import FooterSection from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

function ColorMutationBg() {
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!bgRef.current) return;
    gsap.to(bgRef.current, {
      backgroundPosition: '0% 100%',
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
      },
    });
  }, []);

  return (
    <div
      ref={bgRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background: `linear-gradient(
          180deg,
          #000000 0%,
          #070C8D 20%,
          #39433E 40%,
          #1a0a2e 60%,
          #9A0EE6 75%,
          #4a1a00 85%,
          #E6AE2A 100%
        )`,
        backgroundSize: '100% 400%',
        backgroundPosition: '0% 0%',
      }}
    />
  );
}

export default function App() {
  useSmoothScroll();
  const { mode } = useMode();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {mode === 'noche' && <ColorMutationBg />}

      <Navigation />
      <FloatingToggle />

      {mode === 'dia' ? (
        <>
          <DiaHeroSection />
          <DiaAboutSection />
          <DiaCarruselSection />
          <DiaFilosofiaSection />
          <DiaPoetrySection />
        </>
      ) : (
        <>
          <NocheHeroSection />
          <NocheAboutSection />
          <NocheQuoteSection />
          <NocheCarruselSection />
          <NocheFragmentosSection />
          <NocheManifestoSection />
        </>
      )}

      <FooterSection />
    </div>
  );
}
