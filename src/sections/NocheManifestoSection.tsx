import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import JashdEmblem from '../components/JashdEmblem';
import { useMode } from '../context/ModeContext';

export default function NocheManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const { mode } = useMode();

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
    });
    tl.fromTo(emblemRef.current, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 0.8, duration: 0.8, ease: 'power2.out' }, 0)
      .fromTo(taglineRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.2);
  }, { scope: sectionRef });

  if (mode !== 'noche') return null;

  return (
    <section ref={sectionRef} className="relative w-full py-16">
      <div className="max-w-[600px] mx-auto px-[clamp(1rem,4vw,3rem)] text-center">
        <div ref={emblemRef} className="flex justify-center opacity-0">
          <JashdEmblem className="w-[120px] h-[120px]" color="#F0EDE6" />
        </div>
        <div ref={taglineRef} className="opacity-0">
          <p
            className="font-display text-jash-gold mt-6"
            style={{ fontSize: '1.3rem', lineHeight: 1.4 }}
          >
            Otorgándole orden al caos y voz al silencio.
          </p>
          <p className="font-body text-jash-cream/55 text-[0.8rem] tracking-[0.15em] mt-3 uppercase">
            Danza • Psicología • Música
          </p>
        </div>
      </div>
    </section>
  );
}
