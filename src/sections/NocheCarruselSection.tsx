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
import { nocheObraSlides } from '../content/noche';

export default function NocheCarruselSection() {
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
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
    );

    const items = trackRef.current?.querySelectorAll('[data-slot="carousel-item"]');
    if (items?.length) {
      tl.fromTo(
        items,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
        },
        '-=0.4',
      );
    }
  }, { scope: sectionRef });

  if (mode !== 'noche') return null;

  return (
    <section
      ref={sectionRef}
      id="obra"
      className="relative w-full bg-black overflow-hidden"
      style={{ padding: 'clamp(4rem, 10vh, 8rem) 0' }}
    >
      {/* Grunge noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-[clamp(1rem,4vw,3rem)]">
          {/* ── Section Header ── */}
          <div ref={headerRef}>
            <span className="font-mono text-[#d93737] text-[0.6rem] uppercase tracking-[0.25em] block">
              OBRA
            </span>
          </div>

        {/* ── Carousel ── */}
        <div ref={trackRef} className="mt-12 md:mt-16">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            setApi={setApi}
            className="w-full"
          >
            <CarouselContent>
              {nocheObraSlides.map((slide, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2"
                >
                  <div className="group relative aspect-video overflow-hidden bg-black/80 border border-white/[0.04] hover:border-white/[0.10] transition-colors duration-500">
                    {/* Video background */}
                    <video
                      src={slide.video}
                      className="absolute inset-0 w-full h-full object-cover"
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                    />

                    {/* Dark gradient overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(0deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.50) 35%, rgba(0,0,0,0.20) 60%, rgba(0,0,0,0.05) 100%)',
                      }}
                    />

                    {/* Spray paint accent — top right */}
                    <div
                      className="absolute -top-4 -right-4 w-28 h-28 pointer-events-none opacity-30"
                      style={{
                        background:
                          'radial-gradient(circle at 80% 20%, rgba(217,55,55,0.35) 0%, transparent 70%)',
                        filter: 'blur(3px)',
                      }}
                    />
                    <div
                      className="absolute top-3 right-3 w-14 h-14 pointer-events-none opacity-15"
                      style={{
                        background:
                          'radial-gradient(circle at 60% 30%, rgba(217,55,55,0.50) 0%, transparent 60%)',
                        filter: 'blur(4px)',
                      }}
                    />

                    {/* Slide number — stencil style */}
                    <span className="absolute top-4 left-4 font-mono text-[#d93737] text-[0.6rem] tracking-[0.15em] select-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Bottom content area */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                      {/* Red accent separator */}
                      <div className="w-8 h-[2px] bg-[#d93737] mb-3" />

                      {/* Title */}
                      <h3
                        className="font-display text-jash-cream uppercase leading-[1.1] mb-2"
                        style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)' }}
                      >
                        {slide.title}
                      </h3>

                      {/* Text — newlines preserved */}
                      <p className="font-mono text-jash-cream/65 text-[0.7rem] md:text-[0.8rem] leading-relaxed whitespace-pre-line max-w-[280px]">
                        {slide.text}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="text-[#d93737] border-[#d93737]/30 hover:bg-[#d93737]/10 hover:text-[#d93737] hover:border-[#d93737]/50" />
            <CarouselNext className="text-[#d93737] border-[#d93737]/30 hover:bg-[#d93737]/10 hover:text-[#d93737] hover:border-[#d93737]/50" />
          </Carousel>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2.5 mt-6">
            {nocheObraSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                className={`rounded-full transition-all duration-300 ${
                  current === index
                    ? 'bg-[#d93737] w-6 h-2'
                    : 'bg-white/20 hover:bg-white/40 w-2 h-2'
                }`}
                aria-label={`Ir a slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
