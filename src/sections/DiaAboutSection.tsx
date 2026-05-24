import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { X } from 'lucide-react';
import { useMode } from '../context/ModeContext';
import { diaBio } from '../content/dia';

const aboutPhotoDesc = 'La luz son mis ojos, mis ojos oscuros, pero... ¿por qué me hacen ir hasta esa luz?';

export default function DiaAboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();
  const [showModal, setShowModal] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 78%',
        toggleActions: 'play none none none',
      },
    });
    tl.fromTo(textRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0)
      .fromTo(imgRef.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }, 0.3);
  }, { scope: sectionRef });

  if (mode !== 'dia') return null;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-dia-bg border-t border-dia-border overflow-hidden"
      style={{ padding: 'clamp(4rem, 12vh, 8rem) 0' }}
    >
      <div className="max-w-5xl mx-auto px-[clamp(1rem,4vw,3rem)]">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center">
          {/* Text: 3/5 */}
          <div ref={textRef} className="md:col-span-3 opacity-0">
            <span className="inline-block font-body text-dia-muted text-[0.65rem] uppercase tracking-[0.2em] mb-3 border border-dia-border/40 px-3 py-1 rounded-full">
              Sobre Mí
            </span>
            <h2
              className="font-display text-dia-text leading-[1.1] mt-4 mb-6"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
            >
              Bailarina, soñadora,<br />
              <span className="text-dia-accent">eterna aprendiz del movimiento</span>
            </h2>

            <div className="space-y-5">
              {diaBio.about.split('\n\n').map((paragraph, i) => (
                <p
                  key={i}
                  className="font-body text-dia-text/75 leading-[2]"
                  style={{ fontSize: 'clamp(0.875rem, 1.1vw, 1rem)' }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              {[
                { label: 'Danza', desc: 'Movimiento expresivo' },
                { label: 'Música', desc: 'Lenguaje del alma' },
                { label: 'Creación', desc: 'Coreografía propia' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-dia-accent/60" />
                  <div>
                    <p className="text-dia-text text-[0.8rem] font-medium">{item.label}</p>
                    <p className="text-dia-muted text-[0.65rem] uppercase tracking-[0.1em]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image: 2/5 */}
          <div ref={imgRef} className="md:col-span-2 opacity-0">
            <div className="relative">
              <button
                onClick={() => setShowModal(true)}
                className="block w-full text-left cursor-pointer group"
              >
                <div
                  className="aspect-[3/4] w-full bg-cover bg-center rounded-sm shadow-xl transition-all duration-300 group-hover:opacity-90"
                  style={{
                    backgroundImage: `url("/images/dia/IMG_20190626_191001.jpg")`,
                  }}
                  role="img"
                  aria-label="Diana Paola Agudelo"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/30 to-transparent rounded-sm flex items-end justify-center p-4">
                  <span className="text-white/70 text-[0.55rem] uppercase tracking-[0.15em]">
                    Click para ver más
                  </span>
                </div>
              </button>
              {/* Decorative corner */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-dia-text/10 rounded-sm pointer-events-none" />
            </div>


          </div>
        </div>
      </div>

      {/* Photo modal */}
      {showModal && (
        <AboutPhotoModal onClose={() => setShowModal(false)} />
      )}
    </section>
  );
}

function AboutPhotoModal({ onClose }: { onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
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
      <div ref={cardRef} className="relative max-w-lg w-full bg-dia-bg border border-dia-border rounded-sm overflow-hidden opacity-0">
        <div
          className="w-full aspect-[4/3] bg-cover bg-center"
          style={{ backgroundImage: `url("/images/dia/IMG_20190626_191001.jpg")` }}
        />
        <div className="p-6 md:p-8">
          <p className="text-dia-text/80 leading-relaxed text-sm md:text-base font-light italic">
            &ldquo;{aboutPhotoDesc}&rdquo;
          </p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
