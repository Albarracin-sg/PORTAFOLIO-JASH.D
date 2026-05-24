import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function DiaFilosofiaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 78%',
        toggleActions: 'play none none none',
      },
    });
    tl.fromTo(contentRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0)
      .fromTo(quoteRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.4);
  }, { scope: sectionRef });

  return (
    <section
      id="filosofia"
      ref={sectionRef}
      className="relative w-full bg-dia-100/40 border-t border-dia-border overflow-hidden"
      style={{ padding: 'clamp(4rem, 12vh, 8rem) 0' }}
    >
      <div className="max-w-4xl mx-auto px-[clamp(1rem,4vw,3rem)]">
        <div ref={contentRef} className="opacity-0">
          <span className="inline-block font-body text-dia-muted text-[0.65rem] uppercase tracking-[0.2em] mb-3 border border-dia-border/40 px-3 py-1 rounded-full">
            Inspiración
          </span>

          <h2
            className="font-display text-dia-text leading-[1.1] mt-4 mb-6"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
          >
            El poder del <span className="text-dia-accent">alter ego</span>
          </h2>

          <div className="space-y-5 max-w-3xl">
            <p className="font-body text-dia-text/75 leading-[2]" style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)' }}>
              Carl Jung, el psiquiatra suizo que revolucionó la psicología profunda, nos enseñó que todos llevamos dentro una <strong className="text-dia-text">sombra</strong>: esa parte de nosotros que no mostramos al mundo, pero que está ahí, latente, esperando ser integrada.
            </p>
            <p className="font-body text-dia-text/75 leading-[2]" style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)' }}>
              Jung creía que la verdadera individuación —el proceso de convertirte en quien realmente eres— no consiste en negar la sombra, sino en abrazarla. El alter ego no es un disfraz: es una puerta hacia una versión más completa de uno mismo.
            </p>
            <p className="font-body text-dia-text/75 leading-[2]" style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)' }}>
              JASH.D no es otra persona. Es la misma Diana que baila, pero liberada de toda contención. Es el movimiento sin filtro, la palabra sin censura, el color sin paleta. Diana Paola y JASH.D no son opuestos: son dos caras de la misma moneda, dos lenguajes del mismo ser.
            </p>
          </div>
        </div>

        {/* Jung quote */}
        <div ref={quoteRef} className="opacity-0 mt-12 pl-6 md:pl-10 border-l-2 border-dia-accent/40">
          <blockquote className="text-dia-text/60 italic leading-[2]" style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1.05rem)' }}>
            &ldquo;Nadie se ilumina imaginando figuras de luz, sino haciendo consciente su oscuridad. Lo que niegas te somete; lo que aceptas te transforma.&rdquo;
          </blockquote>
          <cite className="text-dia-muted text-[0.75rem] mt-3 block not-italic tracking-wide">
            — Carl Gustav Jung
          </cite>
        </div>
      </div>
    </section>
  );
}
