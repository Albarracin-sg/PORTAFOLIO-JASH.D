import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMode } from '../context/ModeContext';
import { nocheQuotes } from '../content/noche';

export default function NocheAboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();

  useGSAP(() => {
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
    );
  }, { scope: sectionRef });

  if (mode !== 'noche') return null;

  return (
    <section
      ref={sectionRef}
      id="alter-ego"
      className="relative w-full bg-black overflow-hidden"
      style={{ padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div ref={contentRef} className="max-w-4xl mx-auto px-[clamp(1rem,4vw,3rem)]">
        {/* Tag */}
        <span className="font-mono text-[#d93737] text-[0.6rem] uppercase tracking-[0.25em] block mb-4">
          Alter Ego
        </span>

        {/* Title */}
        <h2 className="font-display text-jash-cream text-3xl md:text-4xl lg:text-5xl leading-[1.15] mb-8">
          Ella es JASH.D
        </h2>

        {/* Red line */}
        <div className="w-12 h-[2px] bg-[#d93737] mb-8" />

        {/* Body text */}
        <div className="font-mono text-jash-cream/65 text-sm md:text-base leading-[2] space-y-5 max-w-[700px]">
          <p>
            Detrás de la coreógrafa, la bailarina, la investigadora del movimiento, hay otra.
            Una que no se define por el título universitario ni por el escenario que conoce el aplauso.
          </p>

          <p>
            JASH.D es el nombre que Diana Agudelo le da a su cuerpo cuando deja de pedir permiso.
            Es la sombra que baila lo que la luz no se atreve a decir.
            Donde Diana explica el movimiento con anatomía, JASH.D lo desgarra con instinto.
          </p>

          <p>
            &ldquo;{nocheQuotes.hesse.text.replace(/^"|"$/g, '')}&rdquo;
          </p>

          <p>
            JASH.D no busca ser entendida. Busca ser sentida.
            Es el fragmento que no encaja, la bestia que no se domestica, el cuerpo que no pide disculpas.
            Es la obra que nace cuando Diana se calla y deja que el silencio hable.
          </p>

          <p>
            Una no existe sin la otra. Diana es la pregunta. JASH.D es la respuesta que no se explica — se baila.
          </p>
        </div>

        {/* Signature */}
        <div className="mt-10 flex items-center gap-3">
          <div className="w-6 h-[1px] bg-[#d93737]" />
          <span className="font-mono text-jash-cream/30 text-[0.6rem] uppercase tracking-[0.2em]">
            DÍANA + JASH.D
          </span>
          <div className="w-6 h-[1px] bg-[#d93737]" />
        </div>

        {/* Manifesto excerpt */}
        <blockquote className="mt-12 border-l border-white/[0.08] pl-6 font-mono text-jash-cream/40 text-xs md:text-sm leading-[1.9] italic max-w-[600px]">
          &ldquo;Otorgándole orden al caos y voz al silencio&rdquo;
          <cite className="block mt-2 text-jash-cream/20 not-italic text-[0.6rem] uppercase tracking-[0.15em]">
            — Manifiesto JASH.D
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
