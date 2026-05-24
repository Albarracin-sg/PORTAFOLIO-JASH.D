import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import JashdEmblem from '../components/JashdEmblem';
import { useMode } from '../context/ModeContext';

const farewells: Record<string, string> = {
  dia: 'La danza es el lenguaje oculto del alma.',
  noche: 'Otorgándole orden al caos y voz al silencio.',
};

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();
  const isNoche = mode === 'noche';

  useGSAP(() => {
    gsap.fromTo(contentRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' } }
    );
  }, { scope: sectionRef });

  const textColor = isNoche ? 'text-jash-cream/55' : 'text-dia-muted';
  const textColorStrong = isNoche ? 'text-jash-cream/80' : 'text-dia-text/80';
  const borderColor = isNoche ? 'border-jash-cream/10' : 'border-dia-border';
  const farewell = farewells[mode] || farewells.dia;

  return (
    <footer
      id="contacto"
      ref={sectionRef}
      className={`relative w-full ${isNoche ? 'bg-black' : 'bg-dia-card border-t border-dia-border'}`}
      style={{ padding: 'clamp(4rem, 10vh, 8rem) 0 clamp(2rem, 5vh, 4rem)' }}
    >
      <div
        ref={contentRef}
        className="max-w-[1200px] mx-auto px-[clamp(1rem,4vw,3rem)] opacity-0"
      >
        {/* Mobile layout (centered stack) */}
        <div className="flex flex-col items-center text-center md:hidden">
          <JashdEmblem className="w-[120px] h-[120px] mb-8" color={isNoche ? '#F0EDE6' : '#1a1a1a'} />

          <div className={`font-body ${textColor} text-[0.85rem] leading-[2.4] mb-6`}>
            <a href="tel:+573022528913" className="block hover:opacity-80 transition-opacity">
              302 252 8913
            </a>
            <a href="mailto:dianapaolaagudeloramirez@gmail.com" className="block hover:opacity-80 transition-opacity">
              dianapaolaagudeloramirez@gmail.com
            </a>
            <span className="block">Bogotá DC</span>
          </div>

          <div className={`w-12 h-[1px] ${isNoche ? 'bg-jash-cream/20' : 'bg-dia-border'} mb-6`} />

          <div className="flex items-center gap-5 mb-8">
            <SocialLinks textColor={textColor} />
          </div>

          <p className={`font-body ${textColor} text-[0.75rem] italic max-w-[300px] leading-relaxed`}>
            &ldquo;{farewell}&rdquo;
          </p>
        </div>

        {/* Desktop layout (3-column spread) */}
        <div className="hidden md:flex md:items-start md:justify-between md:gap-8">
          {/* Left: Emblem */}
          <div className="flex-shrink-0">
            <JashdEmblem className="w-[100px] h-[100px]" color={isNoche ? '#F0EDE6' : '#1a1a1a'} />
          </div>

          {/* Center: Contact */}
          <div className="flex-1 max-w-[400px]">
            <div className={`font-body ${textColor} text-[0.85rem] leading-[2.4]`}>
              <a href="tel:+573022528913" className="block hover:opacity-80 transition-opacity">
                302 252 8913
              </a>
              <a href="mailto:dianapaolaagudeloramirez@gmail.com" className="block hover:opacity-80 transition-opacity break-all">
                dianapaolaagudeloramirez@gmail.com
              </a>
              <span className="block">Bogotá DC</span>
            </div>
            <div className="flex items-center gap-5 mt-5">
              <SocialLinks textColor={textColor} />
            </div>
          </div>

          {/* Right: Farewell */}
          <div className="flex-1 max-w-[350px] flex flex-col items-end justify-center">
            <div className={`w-8 h-[1px] ${isNoche ? 'bg-jash-cream/20' : 'bg-dia-border'} mb-4`} />
            <p className={`font-body ${textColorStrong} text-[0.85rem] italic leading-[1.9] text-right`}>
              &ldquo;{farewell}&rdquo;
            </p>
          </div>
        </div>

        {/* Bottom credit */}
        <div className={`mt-12 pt-6 ${borderColor} border-t text-center`}>
          <p className={`font-body ${textColor} text-[0.65rem] tracking-[0.1em] uppercase`}>
            &copy; {new Date().getFullYear()} Diana Agudelo &mdash; JASH.D
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLinks({ textColor }: { textColor: string }) {
  return (
    <>
      <a
        href="https://www.instagram.com/jash.d_?igsh=MTdxZzc3d3F5NnJ2OQ=="
        target="_blank"
        rel="noopener noreferrer"
        className={`${textColor} hover:opacity-100 transition-all hover:scale-110`}
        aria-label="Instagram"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      </a>

      <a
        href="https://www.tiktok.com/@jash.d_?_r=1&_t=ZS-96Z3YYSSODJ"
        target="_blank"
        rel="noopener noreferrer"
        className={`${textColor} hover:opacity-100 transition-all hover:scale-110`}
        aria-label="TikTok"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      </a>

      <a
        href="https://wa.me/573022528913"
        target="_blank"
        rel="noopener noreferrer"
        className={`${textColor} hover:opacity-100 transition-all hover:scale-110`}
        aria-label="WhatsApp"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  );
}
