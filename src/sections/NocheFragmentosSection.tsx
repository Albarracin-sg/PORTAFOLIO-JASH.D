import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '../components/ui/carousel';
import { useMode } from '../context/ModeContext';
import { nocheExperimental } from '../content/noche';

export default function NocheFragmentosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on('select', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      headerRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
    );

    const items = trackRef.current?.querySelectorAll('[data-slot="carousel-item"]');
    if (items?.length) {
      tl.fromTo(
        items,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.3',
      );
    }
  }, { scope: sectionRef });

  if (mode !== 'noche') return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black overflow-hidden"
      style={{ padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      <div className="max-w-5xl mx-auto px-[clamp(1rem,4vw,3rem)]">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
          <span className="font-mono text-[#d93737] text-[0.6rem] uppercase tracking-[0.25em]">
            Fragmentos
          </span>
        </div>

        {/* Carousel */}
        <div ref={trackRef}>
          <Carousel
            opts={{ align: 'center', loop: true }}
            setApi={setApi}
            className="w-full"
          >
            <CarouselContent>
              {nocheExperimental.map((piece, index) => (
                <CarouselItem key={index} className="md:basis-2/3 lg:basis-3/5">
                  <div className="relative border border-white/[0.06] bg-black/60 backdrop-blur-sm p-10 md:p-14 min-h-[320px] md:min-h-[400px] flex flex-col justify-center">
                    {/* Decorative quote mark */}
                    <span className="text-jash-cream/5 text-[6rem] md:text-[8rem] font-serif absolute -top-2 right-4 leading-none pointer-events-none select-none">
                      &rdquo;
                    </span>

                    {/* Number */}
                    <span className="font-mono text-[#d93737] text-[0.55rem] tracking-[0.15em] mb-6">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Red accent */}
                    <div className="w-8 h-[2px] bg-[#d93737] mb-5" />

                    {/* Title */}
                    <h3 className="font-display text-jash-cream text-xl md:text-2xl uppercase tracking-[0.05em] mb-6">
                      {piece.title}
                    </h3>

                    {/* Text */}
                    <div className="font-mono text-jash-cream/65 text-sm md:text-base leading-[1.9] whitespace-pre-line">
                      {piece.text}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="text-[#d93737] border-[#d93737]/30 hover:bg-[#d93737]/10 hover:text-[#d93737]" />
            <CarouselNext className="text-[#d93737] border-[#d93737]/30 hover:bg-[#d93737]/10 hover:text-[#d93737]" />
          </Carousel>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2.5 mt-8">
            {nocheExperimental.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                className={`rounded-full transition-all duration-300 ${
                  current === index
                    ? 'bg-[#d93737] w-6 h-2'
                    : 'bg-white/20 hover:bg-white/40 w-2 h-2'
                }`}
                aria-label={`Fragmento ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
