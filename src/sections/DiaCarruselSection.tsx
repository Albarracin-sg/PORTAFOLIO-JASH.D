import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';
import { useMode } from '../context/ModeContext';
import { diaPhotos } from '../content/dia';

export default function DiaCarruselSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const autoplayRef = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true })
  );
  const { mode } = useMode();

  useGSAP(() => {
    gsap.fromTo(sectionRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
    );
  }, { scope: sectionRef });

  const [api, setApi] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
    api.on('select', () => setSelectedIndex(api.selectedScrollSnap()));
  }, [api]);

  if (mode !== 'dia') return null;

  return (
    <section
      id="obra"
      ref={sectionRef}
      className="relative w-full bg-dia-bg border-t border-dia-border"
      style={{ padding: 'clamp(3rem, 8vh, 6rem) 0' }}
    >
      <div className="max-w-[1200px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <p className="font-body text-dia-muted text-[0.7rem] uppercase tracking-[0.15em] mb-8 text-center">
          Galería
        </p>

          <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          plugins={[autoplayRef.current]}
          className="w-full"
        >
          <CarouselContent>
            {diaPhotos.map((src, index) => (
              <CarouselItem key={index} className="basis-full md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <div
                    className="aspect-[3/4] md:aspect-[3/4] bg-cover bg-center rounded-sm"
                    style={{ backgroundImage: `url("${encodeURI(src)}")` }}
                    role="img"
                    aria-label={`Foto ${index + 1} de Diana`}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex text-dia-text border-dia-border hover:bg-dia-100" />
          <CarouselNext className="hidden md:flex text-dia-text border-dia-border hover:bg-dia-100" />
        </Carousel>

        {/* Mobile dots indicator */}
        <div className="flex md:hidden justify-center gap-2 mt-4">
          {diaPhotos.map((_, i) => (
            <span
              key={i}
              className={`block rounded-full transition-all duration-300 ${
                i === selectedIndex
                  ? 'w-5 h-1.5 bg-dia-text'
                  : 'w-1.5 h-1.5 bg-dia-border'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
