import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMode } from '../context/ModeContext';
import { diaBio } from '../content/dia';

export default function DiaHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 1.5 }, 0)
      .fromTo(contentRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2 }, 0.5);
  }, { scope: sectionRef });

  if (mode !== 'dia') return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden bg-dia-bg"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover md:object-[50%_50%] object-[50%_30%]"
        aria-hidden="true"
        poster="/images/dia/IMG_20190626_191001.jpg"
      >
        <source src="/videos/noche/C0010.MP4" type="video/mp4" />
      </video>

      {/* Overlay gradient */}
      <div
        ref={overlayRef}
        className="absolute inset-0 opacity-0"
        style={{
          background: 'linear-gradient(135deg, rgba(245,240,235,0.92) 0%, rgba(245,240,235,0.7) 50%, rgba(245,240,235,0.3) 100%)',
        }}
      />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")" }} />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full opacity-0 px-[clamp(1rem,4vw,3rem)]"
      >
        <div className="max-w-[900px] mx-auto text-center md:text-left">
          {/* Badge */}
          <span className="inline-block font-body text-dia-muted/60 text-[0.65rem] uppercase tracking-[0.2em] mb-6 border border-dia-border/40 px-4 py-1.5 rounded-full backdrop-blur-sm bg-dia-bg/30">
            Bailarina &bull; Coreógrafa &bull; Creadora
          </span>

          {/* Name */}
          <h1
            className="font-display text-dia-text leading-[1.05] mb-6"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)' }}
          >
            {diaBio.name}
          </h1>

          {/* Divider */}
          <div className="w-16 h-[2px] bg-dia-accent mx-auto md:mx-0 mb-6" />

          {/* Tagline */}
          <p
            className="font-body text-dia-text/80 leading-[1.9] max-w-[580px] mx-auto md:mx-0"
            style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)' }}
          >
            {diaBio.tagline}
          </p>

          {/* Bio excerpt */}
          <p
            className="font-body text-dia-text/50 leading-[1.8] max-w-[520px] mx-auto md:mx-0 mt-4 text-sm italic"
          >
            &ldquo;Empecé siendo una bailarina empírica y terminé en la universidad estudiando lo que tanto me daba vida y movimiento.&rdquo;
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <svg
          className="w-5 h-5 text-dia-text/30 animate-bounce-down"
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
