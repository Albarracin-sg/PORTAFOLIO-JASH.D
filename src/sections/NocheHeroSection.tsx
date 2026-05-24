import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import JashdEmblem from '../components/JashdEmblem';

export default function NocheHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(nameRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2 }, 0.3)
      .fromTo(roleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, 0.6)
      .fromTo(emblemRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }, 0.9)
      .fromTo(quoteRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9 }, 1.2)
      .fromTo(chevronRef.current, { opacity: 0 }, { opacity: 0.6, duration: 0.6 }, 1.8);
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
        aria-hidden="true"
        role="presentation"
        poster="/images/hero-poster.jpg"
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>
      {/* Mobile fallback image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center md:hidden"
        style={{ backgroundImage: 'url(/images/hero-poster.jpg)' }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-[clamp(1rem,4vw,3rem)] max-w-[800px]">
        <h1
          ref={nameRef}
          className="font-display text-jash-cream uppercase tracking-[0.1em] opacity-0"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', lineHeight: 1.1 }}
        >
          DIANA AGUDELO
        </h1>
        <p
          ref={roleRef}
          className="font-body text-jash-cream/55 text-[0.875rem] tracking-[0.2em] uppercase mt-4 opacity-0"
        >
          Danza • Psicología • Música
        </p>
        <div ref={emblemRef} className="flex justify-center my-8 opacity-0">
          <JashdEmblem
            className="w-[clamp(100px,18vw,200px)] h-auto"
            color="#F0EDE6"
          />
        </div>
        <div ref={quoteRef} className="opacity-0">
          <p
            className="font-display text-jash-cream/70 italic max-w-[600px] mx-auto"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', lineHeight: 1.6 }}
          >
            &ldquo;El pájaro rompe el cascarón. El cascarón es el mundo. Quien quiera nacer, tiene que destruir un mundo.&rdquo;
          </p>
          <p className="font-body text-jash-cream/55 text-[0.75rem] mt-3">
            — Hermann Hesse (Demian)
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={chevronRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0"
      >
        <svg
          className="w-6 h-6 text-jash-cream animate-bounce-down"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
