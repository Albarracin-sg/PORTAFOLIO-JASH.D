import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Autoplay from 'embla-carousel-autoplay';
import { X } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';
import { useMode } from '../context/ModeContext';
import { diaPhotos, type DiaPhoto } from '../content/dia';

export default function DiaCarruselSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const autoplayRef = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true })
  );
  const { mode } = useMode();
  const [selectedPhoto, setSelectedPhoto] = useState<DiaPhoto | null>(null);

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
    <>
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
            opts={{ align: 'start', loop: true }}
            plugins={[autoplayRef.current]}
            className="w-full"
          >
            <CarouselContent>
              {diaPhotos.map((photo, index) => (
                <CarouselItem key={index} className="basis-full md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <button
                      onClick={() => photo.description ? setSelectedPhoto(photo) : null}
                      className={`block w-full text-left ${
                        photo.description
                          ? 'cursor-pointer group'
                          : 'cursor-default'
                      }`}
                    >
                      <div
                        className="aspect-[3/4] bg-cover bg-center rounded-sm transition-all duration-300 group-hover:opacity-90"
                        style={{ backgroundImage: `url("${encodeURI(photo.src)}")` }}
                        role="img"
                        aria-label={`Foto ${index + 1} de Diana`}
                      >
                        {photo.description && (
                          <div className="w-full h-full flex items-end justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/40 to-transparent p-4">
                            <span className="text-white/80 text-[0.6rem] uppercase tracking-[0.15em]">
                              Click para ver más
                            </span>
                          </div>
                        )}
                      </div>
                    </button>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex text-dia-text border-dia-border hover:bg-dia-100" />
            <CarouselNext className="hidden md:flex text-dia-text border-dia-border hover:bg-dia-100" />
          </Carousel>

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

      {/* Modal */}
      {selectedPhoto && (
        <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </>
  );
}

function PhotoModal({ photo, onClose }: { photo: DiaPhoto; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
    gsap.fromTo(cardRef.current, { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, delay: 0.1, ease: 'power3.out' });

    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div
        ref={cardRef}
        className="relative max-w-lg w-full bg-dia-bg border border-dia-border rounded-sm overflow-hidden opacity-0"
      >
        {/* Image */}
        <div
          className="w-full aspect-[4/3] bg-cover bg-center"
          style={{ backgroundImage: `url("${encodeURI(photo.src)}")` }}
        />

        {/* Description */}
        <div className="p-6 md:p-8">
          <p className="text-dia-text/80 leading-relaxed text-sm md:text-base font-light italic">
            &ldquo;{photo.description}&rdquo;
          </p>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60 transition-all duration-200"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
