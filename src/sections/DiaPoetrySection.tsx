import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { diaPoems } from '../content/dia';

export default function DiaPoetrySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const total = diaPoems.length;
  const touchX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
  };

  useGSAP(() => {
    const cards = sectionRef.current?.querySelectorAll('.poem-card');
    if (!cards) return;
    gsap.fromTo(cards, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', toggleActions: 'play none none none' },
    });
  }, { scope: sectionRef });

  const prev = () => setCurrent((c) => (c === 0 ? total - 1 : c - 1));
  const next = () => setCurrent((c) => (c === total - 1 ? 0 : c + 1));
  const poem = diaPoems[current];

  return (
    <section ref={sectionRef} className="relative w-full bg-dia-bg py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light text-dia-text mb-2 text-center tracking-wide">
          Escritos
        </h2>
        <p className="text-dia-muted text-sm text-center mb-8 max-w-md mx-auto leading-relaxed">
          Fragmentos que dan forma al movimiento interior
        </p>

        {/* Mobile: carrusel */}
        <div className="md:hidden">
          <div
            className="relative bg-dia-100/40 backdrop-blur-sm border border-dia-border rounded-sm p-6 flex flex-col"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <span className="text-dia-muted/15 text-[4rem] font-serif absolute top-1 right-3 leading-none pointer-events-none select-none">
              &ldquo;
            </span>
            <span className="text-dia-muted/30 text-[0.55rem] uppercase tracking-[0.15em] mb-2 block">
              {current + 1} / {total}
            </span>
            <h3 className="text-sm font-medium text-dia-text/80 mb-4 tracking-wider uppercase flex-shrink-0">
              {poem.title}
            </h3>
            <div className="text-dia-text/65 leading-relaxed whitespace-pre-line font-light text-sm flex-1 overflow-y-auto pr-1">
              {poem.text}
            </div>
          </div>

          {/* Nav mobile */}
          <div className="flex items-center justify-between mt-4">
            <button onClick={prev} className="text-dia-text/40 hover:text-dia-text p-2">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              {diaPoems.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-dia-text w-4' : 'bg-dia-border'
                  }`}
                  aria-label={`Poema ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="text-dia-text/40 hover:text-dia-text p-2">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {diaPoems.map((poem, i) => (
            <article
              key={i}
              className="poem-card relative bg-dia-100/40 backdrop-blur-sm border border-dia-border rounded-sm p-8 opacity-0 flex flex-col transition-all duration-300 hover:bg-dia-100/70 hover:border-dia-text/20 hover:shadow-sm hover:-translate-y-0.5"
              style={{ height: 'clamp(300px, 50vh, 400px)' }}
            >
              <span className="text-dia-muted/15 text-[4rem] font-serif absolute top-1 right-3 leading-none pointer-events-none select-none">
                &ldquo;
              </span>
              <span className="text-dia-muted/30 text-[0.55rem] uppercase tracking-[0.15em] mb-2 block">
                0{i + 1}
              </span>
              <h3 className="text-sm md:text-base font-medium text-dia-text/80 mb-4 tracking-wider uppercase flex-shrink-0">
                {poem.title}
              </h3>
            <div className="text-dia-text/65 leading-relaxed whitespace-pre-line font-light text-sm flex-1 overflow-y-auto pr-1">
                {poem.text}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
