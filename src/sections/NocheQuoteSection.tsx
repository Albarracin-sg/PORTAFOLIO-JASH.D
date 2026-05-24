import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMode } from '../context/ModeContext';

export default function NocheQuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();

  useGSAP(() => {
    gsap.fromTo(leftRef.current,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } }
    );
    gsap.fromTo(rightRef.current,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2, scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } }
    );
  }, { scope: sectionRef });

  if (mode !== 'noche') return null;

  return (
    <section ref={sectionRef} id="filosofia" className="relative w-full min-h-[60vh] flex flex-col md:flex-row">
      {/* Left: Video */}
      <div ref={leftRef} className="w-full md:w-1/2 min-h-[40vh] md:min-h-[60vh] relative opacity-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover hidden md:block"
          aria-hidden="true"
          role="presentation"
          poster="/images/quote-poster.jpg"
        >
          <source src="/videos/quote-video.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center md:hidden"
          style={{ backgroundImage: 'url(/images/quote-poster.jpg)' }}
        />
      </div>

      {/* Right: Quote */}
      <div
        ref={rightRef}
        className="w-full md:w-1/2 min-h-[40vh] md:min-h-[60vh] flex items-center justify-center bg-black/85 px-[clamp(1.5rem,4vw,3rem)] py-12 opacity-0"
      >
        <div className="max-w-[500px]">
          <p
            className="font-display text-jash-crimson"
            style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', lineHeight: 1.5 }}
          >
            &ldquo;El arte debería consolar a los perturbados y perturbar a los acomodados&rdquo;
          </p>
          <p className="font-body text-jash-cream/55 text-[0.8rem] mt-6 text-right">
            Banksy
          </p>
        </div>
      </div>
    </section>
  );
}
