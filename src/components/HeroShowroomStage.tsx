import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_VEHICLE_META } from '../data/catalog';
import { JimnyBlueprintGraphic } from './BrandMark';

interface HeroSlide {
  id: string;
  brand: string;
  model: string;
  title: string;
  plate: string;
  tag: string;
  src: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'vw-golf',
    brand: 'Volkswagen',
    model: 'Golf',
    title: HERO_VEHICLE_META.title,
    plate: HERO_VEHICLE_META.plate,
    tag: 'Compacte · Transit Dar → RDC',
    src: HERO_VEHICLE_META.src,
    alt: HERO_VEHICLE_META.alt,
  },
  {
    id: 'mercedes-e200',
    brand: 'Mercedes-Benz',
    model: 'Classe E 200',
    title: 'Mercedes-Benz Classe E 200',
    plate: 'IT 8540 YAMBU',
    tag: 'Berline · Gris Argent',
    src: '/images/deliveries/mercedes-e200-1.webp',
    alt: 'Mercedes-Benz Classe E 200 gris argent portant la plaque IT 8540 YAMBU',
  },
  {
    id: 'mazda-cx5',
    brand: 'Mazda',
    model: 'CX-5 AWD',
    title: 'Mazda CX-5 AWD Skyactiv',
    plate: 'IT 0041 YAMBU',
    tag: 'SUV 4x4 · Noir Métallisé',
    src: '/images/deliveries/mazda-cx5-noir-2.webp',
    alt: 'Mazda CX-5 AWD Skyactiv noir métallisé — plaque IT 0041 YAMBU',
  },
  {
    id: 'mini-countryman',
    brand: 'MINI',
    model: 'Countryman',
    title: 'MINI Countryman · Bicolore',
    plate: 'IT 5616 YAMBU',
    tag: 'Compacte · Blanc & Toit Noir',
    src: '/images/deliveries/mini-5616-1.webp',
    alt: 'MINI Countryman blanche à toit noir — plaque IT 5616 YAMBU',
  },
  {
    id: 'volvo-v60',
    brand: 'Volvo',
    model: 'V60 DRIVe',
    title: 'Volvo V60 DRIVe · Rouge',
    plate: 'IT 7360 YAMBU',
    tag: 'Break · Importation',
    src: '/images/deliveries/volvo-v60-3.webp',
    alt: 'Volvo V60 DRIVe rouge — plaque IT 7360 YAMBU',
  },
];

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? 44 : -44,
    opacity: 0,
    scale: 1.03,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -44 : 44,
    opacity: 0,
    scale: 0.985,
  }),
};

interface HeroShowroomStageProps {
  onOrderModel: (brand: string, model: string) => void;
}

/**
 * Interactive automotive showroom stage inspired by modern luxury dealership showcases:
 * directional slide transitions, illuminated floor hairline, clean telemetry footer,
 * and direct conversion shortcut without slowing initial LCP.
 */
export function HeroShowroomStage({ onOrderModel }: HeroShowroomStageProps) {
  const prefersReduced = useReducedMotion();
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const total = HERO_SLIDES.length;
  const active = HERO_SLIDES[index] ?? HERO_SLIDES[0];

  const paginate = useCallback(
    (delta: number) => {
      setSlide(([prev]) => [(prev + delta + total) % total, delta >= 0 ? 1 : -1]);
    },
    [total],
  );

  // Calm auto-advance when visible and not hovered/reduced-motion
  useEffect(() => {
    if (paused || prefersReduced) return;
    const id = window.setInterval(() => {
      paginate(1);
    }, 6200);
    return () => window.clearInterval(id);
  }, [paused, prefersReduced, paginate]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      paginate(delta < 0 ? 1 : -1);
    }
  };

  const isFailed = failedMap[active.src];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="flex-1 rounded-2xl overflow-hidden border border-white/15 bg-[#061121] flex flex-col shadow-[0_28px_64px_-24px_rgba(0,0,0,0.9)]"
    >
      {/* Top Showroom Telemetry Strip (unboxed clean metadata) */}
      <div className="px-4 py-2.5 sm:px-5 bg-[#050d1a] border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0 font-mono text-[11px] tracking-wider">
          <span className="text-[#e6d4a3] font-bold tabular-nums">
            0{index + 1} / 0{total}
          </span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span className="text-[#cbd5e1] truncate">{active.plate}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Véhicule précédent"
            className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg border border-white/12 bg-[#071426] hover:border-[#c9a34a]/70 text-white/90 hover:text-[#e6d4a3] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Véhicule suivant"
            className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg border border-white/12 bg-[#071426] hover:border-[#c9a34a]/70 text-white/90 hover:text-[#e6d4a3] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Vehicle Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full aspect-[1000/614] bg-[#040a14] overflow-hidden select-none"
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <m.div
            key={active.id}
            custom={direction}
            variants={prefersReduced ? undefined : SLIDE_VARIANTS}
            initial={prefersReduced ? { opacity: 1 } : 'enter'}
            animate={prefersReduced ? { opacity: 1 } : 'center'}
            exit={prefersReduced ? { opacity: 0 } : 'exit'}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {!isFailed ? (
              <img
                src={active.src}
                alt={active.alt}
                width={HERO_VEHICLE_META.width}
                height={HERO_VEHICLE_META.height}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setFailedMap((prev) => ({ ...prev, [active.src]: true }))}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <JimnyBlueprintGraphic />
            )}
          </m.div>
        </AnimatePresence>

        {/* Bottom Showroom Vignette & Illuminated Pedestal Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#040a14]/90 via-[#040a14]/25 to-transparent"
        />

        {/* Sleek Segment Progress Indicators */}
        <div className="absolute inset-x-4 bottom-3 flex items-center gap-1.5 z-10">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === index;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlide([idx, idx >= index ? 1 : -1])}
                aria-label={`Afficher ${slide.title}`}
                aria-current={isCurrent ? 'true' : undefined}
                className="group relative flex-1 h-4 flex items-center cursor-pointer"
              >
                <span className="w-full h-[2.5px] rounded-full bg-white/25 overflow-hidden block">
                  <span
                    className={`block h-full rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-full bg-[#e6d4a3]'
                        : idx < index
                          ? 'w-full bg-[#c9a34a]/55'
                          : 'w-0 bg-transparent group-hover:w-1/2 group-hover:bg-white/45'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Spec & Instant Conversion Bar */}
      <div className="px-4 py-3.5 sm:px-5 bg-[#050d1a] border-t border-white/10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-mono text-[10px] sm:text-[11px] text-[#e6d4a3] tracking-wider truncate">
            {active.tag}
          </div>
          <div className="font-display-wide text-sm sm:text-base font-bold text-white mt-0.5 truncate">
            {active.title}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOrderModel(active.brand, active.model)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#c9a34a]/15 hover:bg-[#c9a34a] border border-[#c9a34a]/45 text-[#e6d4a3] hover:text-[#050d1a] text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
          >
            Commander
          </button>
          <a
            href="#realisations"
            aria-label="Ouvrir la galerie complète des réalisations"
            className="group min-h-[38px] px-2.5 py-1.5 rounded-lg border border-white/12 hover:border-[#e6d4a3]/50 text-xs font-semibold text-white hover:text-[#e6d4a3] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
          >
            <span className="hidden sm:inline">Showroom</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
