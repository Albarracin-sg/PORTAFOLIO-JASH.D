import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';
import { useMode } from '../context/ModeContext';
import { nocheVideos } from '../content/noche';

export default function NocheCarruselSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { mode } = useMode();

  useGSAP(() => {
    gsap.fromTo(sectionRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
    );
  }, { scope: sectionRef });

  if (mode !== 'noche') return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black/90"
      style={{ padding: 'clamp(3rem, 8vh, 6rem) 0' }}
    >
      <div className="max-w-[1200px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <p className="font-body text-jash-cream/55 text-[0.7rem] uppercase tracking-[0.15em] mb-8 text-center">
          Video Obra
        </p>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {nocheVideos.map((src, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <div className="aspect-video relative overflow-hidden rounded-sm bg-black/60">
                    <video
                      src={src}
                      className="absolute inset-0 w-full h-full object-cover"
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                    />
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-jash-cream border-jash-cream/30 hover:bg-white/10" />
          <CarouselNext className="text-jash-cream border-jash-cream/30 hover:bg-white/10" />
        </Carousel>
      </div>
    </section>
  );
}
