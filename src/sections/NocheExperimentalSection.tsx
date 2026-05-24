import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMode } from '../context/ModeContext';
import { nocheExperimental } from '../content/noche';

export default function NocheExperimentalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { mode } = useMode();

  useGSAP(() => {
    const cards = sectionRef.current?.querySelectorAll('.exp-card');
    if (!cards) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: sectionRef });

  if (mode !== 'noche') return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div className="max-w-5xl mx-auto px-[clamp(1rem,4vw,3rem)]">
        <p className="font-mono text-jash-cream/30 text-[0.65rem] uppercase tracking-[0.2em] mb-12 text-center">
          Fragmentos
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {nocheExperimental.map((piece, i) => {
            const isFirst = i === 0;

            return (
              <article
                key={i}
                className={`exp-card group relative border border-white/5 bg-black/40 backdrop-blur-sm p-8 md:p-10 transition-all duration-700 hover:border-white/15 hover:bg-black/60 ${
                  isFirst ? 'md:col-span-2 md:grid md:grid-cols-2 md:gap-8' : ''
                }`}
              >
                <span className="text-jash-cream/5 text-[5rem] md:text-[7rem] font-serif absolute -top-4 right-4 leading-none pointer-events-none select-none">
                  &rdquo;
                </span>

                <h3 className="text-sm font-mono text-jash-cream/40 tracking-[0.15em] uppercase mb-6 relative z-10">
                  {piece.title}
                </h3>

                <div className="text-jash-cream/70 leading-relaxed whitespace-pre-line font-light text-base md:text-base relative z-10">
                  {piece.text}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
