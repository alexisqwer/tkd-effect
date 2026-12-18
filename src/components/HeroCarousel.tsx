import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/brand';
import { PageRoute } from '../types';

interface HeroCarouselProps {
  onNavigate: (route: PageRoute) => void;
}

export function HeroCarousel({ onNavigate }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[activeIndex];

  const ctaClasses =
    slide.ctaVariant === 'red-pill'
      ? 'rounded-full bg-[#c8102e] px-8 py-3.5 text-base font-bold tracking-wider text-white shadow-lg transition hover:bg-[#a50d26] hover:scale-[1.02]'
      : slide.ctaVariant === 'blue-rect'
        ? 'rounded-[5px] bg-[#1d63dc] px-7 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#1752b8]'
        : 'rounded-full bg-[#1d63dc] px-8 py-3.5 text-base font-bold tracking-wider text-white shadow-lg transition hover:bg-[#1752b8] hover:scale-[1.02]';

  return (
    <section
      className="relative w-full overflow-hidden bg-[#1b1b1b] min-h-[470px] lg:min-h-[680px] flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Destacados de Taekwondo"
    >
      {/* Background Image */}
      {HERO_SLIDES.map((item, idx) => (
        <img
          key={item.id}
          src={item.image}
          alt={item.headlinePrimary}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      {/* Dark Vignette & Concrete Contrast Overlay */}
      <div
        className={`absolute inset-0 ${
          slide.layout === 'sale-banner'
            ? 'bg-gradient-to-t from-black/80 via-[#262626]/70 to-black/60'
            : 'bg-gradient-to-r from-[#171717]/95 via-[#1c1c1c]/65 to-transparent'
        }`}
      />

      {/* Red hazard stripes accent for Sale Slide */}
      {slide.layout === 'sale-banner' && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(45deg,#c8102e,#c8102e_18px,#171717_18px,#171717_36px)]"
          aria-hidden="true"
        />
      )}

      {/* Slide Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-12 sm:px-14 lg:px-20 py-16">
        {slide.layout === 'sale-banner' ? (
          <div className="mx-auto max-w-2xl text-center">
            {slide.eyebrow && (
              <span className="inline-block rounded-full border border-[#c8102e]/60 bg-[#c8102e]/20 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white mb-4">
                {slide.eyebrow}
              </span>
            )}
            <h1 className="font-['Poppins'] text-4xl sm:text-6xl lg:text-[64px] font-black uppercase leading-[1.03] tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)]">
              {slide.headlinePrimary}{' '}
              <span className="block text-[#c8102e]">{slide.headlineAccent}</span>
            </h1>
            {slide.subline && (
              <p className="mt-4 text-sm sm:text-base text-white/85 max-w-lg mx-auto">
                {slide.subline}
              </p>
            )}
            <div className="mt-8">
              <button type="button" onClick={() => onNavigate(slide.ctaRoute)} className={`${ctaClasses} cursor-pointer`}>
                {slide.ctaLabel}
              </button>
            </div>
          </div>
        ) : slide.layout === 'fighter-hero' ? (
          <div className="max-w-2xl text-left">
            <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-[36px] font-extrabold uppercase leading-tight tracking-tight text-white">
              EQUIPO DE <span className="text-[#1d63dc]">ALTO RENDIMIENTO</span>
            </h2>
            <h1 className="mt-2 font-['Poppins'] text-4xl sm:text-5xl lg:text-[62px] font-black uppercase leading-[1.02] tracking-tight text-white">
              DE TAEKWONDISTAS
              <span className="block">
                PARA <span className="text-[#c8102e]">TAEKWONDISTAS</span>
              </span>
            </h1>
            <div className="mt-8">
              <button type="button" onClick={() => onNavigate(slide.ctaRoute)} className={`${ctaClasses} cursor-pointer`}>
                {slide.ctaLabel}
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-xl text-left">
            <h1 className="font-['Poppins'] text-4xl sm:text-5xl lg:text-[62px] font-black uppercase leading-[1.02] tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.7)]">
              {slide.headlinePrimary}{' '}
              <span className="block text-white">{slide.headlineAccent}</span>
            </h1>
            {slide.subline && (
              <p className="mt-4 text-sm sm:text-base text-white/85 max-w-md leading-relaxed">
                {slide.subline}
              </p>
            )}
            <div className="mt-7">
              <button type="button" onClick={() => onNavigate(slide.ctaRoute)} className={`${ctaClasses} cursor-pointer`}>
                {slide.ctaLabel}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Carousel Left / Right Chevrons */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Slide anterior"
        className="absolute left-1 sm:left-4 top-1/2 z-20 -translate-y-1/2 rounded-full p-1.5 sm:p-2 text-white/65 transition hover:bg-black/40 hover:text-white cursor-pointer"
      >
        <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Siguiente slide"
        className="absolute right-1 sm:right-4 top-1/2 z-20 -translate-y-1/2 rounded-full p-1.5 sm:p-2 text-white/65 transition hover:bg-black/40 hover:text-white cursor-pointer"
      >
        <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" />
      </button>

      {/* Bottom Thin Horizontal Bar Indicators (matching Fight Effect's 5 bars) */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Ir al slide ${idx + 1}`}
            className={`h-[3px] w-7 transition-all cursor-pointer ${
              idx === activeIndex ? 'bg-white' : 'bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
