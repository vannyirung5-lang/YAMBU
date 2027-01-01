import React, { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Play,
  X,
} from 'lucide-react';
import { RENTAL_TRUCKS, type RentalTruckItem } from '../data/catalog';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';

interface RentalFleetShowcaseProps {
  onRentTruck: (category: string, note: string) => void;
}

interface RentalTruckCardProps {
  truck: RentalTruckItem;
  onInspect: (truck: RentalTruckItem, mediaIdx: number) => void;
  onRent: (category: string, note: string) => void;
}

function RentalTruckCard({ truck, onInspect, onRent }: RentalTruckCardProps) {
  const [mediaIdx, setMediaIdx] = useState(0);
  const total = truck.media.length;
  const active = truck.media[mediaIdx] ?? truck.media[0];
  const videoCount = truck.media.filter((item) => item.type === 'video').length;
  const photoCount = truck.media.filter((item) => item.type === 'image').length;

  const stepMedia = (e: React.MouseEvent, delta: number) => {
    e.stopPropagation();
    setMediaIdx((prev) => (prev + delta + total) % total);
  };

  return (
    <article className="surface-card w-full rounded-2xl bg-[#050d1a] border border-white/12 hover:border-[#c9a34a]/60 overflow-hidden flex flex-col">
      {/* Interactive Photo / Video Preview Stage */}
      <div className="relative w-full aspect-[16/10] bg-[#040a14] overflow-hidden group">
        <button
          type="button"
          onClick={() => onInspect(truck, mediaIdx)}
          aria-label={`Inspecter ${truck.name} — ${active.label}`}
          className="relative block w-full h-full cursor-pointer focus-visible:outline-none"
        >
          <img
            src={active.type === 'video' ? active.poster || active.src : active.src}
            alt={`${truck.name} — ${active.label}`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          {/* Video play indicator overlay when current slide is a video */}
          {active.type === 'video' && (
            <span className="absolute inset-0 flex items-center justify-center bg-[#040a14]/25 group-hover:bg-[#040a14]/15 transition-colors">
              <span className="w-14 h-14 rounded-full bg-[#c9a34a]/95 text-[#050d1a] flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-110">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </span>
            </span>
          )}
        </button>

        {/* Bottom contrast scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#040a14]/90 via-[#040a14]/35 to-transparent"
        />

        {/* Prev / Next 44px controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => stepMedia(e, -1)}
              aria-label={`Vue précédente de ${truck.name}`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-[#050d1a]/82 border border-white/15 text-white flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#c9a34a]/70 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => stepMedia(e, 1)}
              aria-label={`Vue suivante de ${truck.name}`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-[#050d1a]/82 border border-white/15 text-white flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:border-[#c9a34a]/70 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Bottom media telemetry strip */}
        <div className="absolute inset-x-3.5 bottom-2.5 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1.5">
            {truck.media.map((item, idx) => (
              <span
                key={`${item.src}-${idx}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === mediaIdx ? 'w-5 bg-[#e6d4a3]' : 'w-1.5 bg-white/45'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => onInspect(truck, mediaIdx)}
            className="pointer-events-auto min-h-[36px] inline-flex items-center gap-1.5 rounded-lg bg-[#050d1a]/88 border border-white/15 px-2.5 py-1.5 text-[11px] font-mono text-white hover:border-[#c9a34a]/65 transition-colors cursor-pointer tabular-nums"
          >
            {videoCount > 0 ? (
              <Film className="w-3.5 h-3.5 text-[#e6d4a3]" />
            ) : (
              <Images className="w-3.5 h-3.5 text-[#e6d4a3]" />
            )}
            <span>
              {videoCount > 0
                ? `${videoCount} vidéos · ${photoCount} photos`
                : `${photoCount} photos`}
            </span>
          </button>
        </div>
      </div>

      {/* Card Content & Structured Specs */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] text-[#e6d4a3] tracking-wider">
            Disponible en location · {truck.conditionNote}
          </p>
          <h3 className="font-display-wide text-xl font-bold text-white mt-1.5">
            {truck.name}
          </h3>
          <p className="text-xs sm:text-sm text-[#b0bccb] mt-2 leading-relaxed">
            {truck.summary}
          </p>

          <dl className="mt-4 pt-3.5 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9fb0c7]">
                Motorisation
              </dt>
              <dd className="font-semibold text-white mt-0.5">{truck.powerSpec}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9fb0c7]">
                Châssis
              </dt>
              <dd className="font-semibold text-white mt-0.5">{truck.axleConfig}</dd>
            </div>
          </dl>
        </div>

        <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(truck, mediaIdx)}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#e6d4a3] hover:text-white transition-colors cursor-pointer"
          >
            <span>
              {videoCount > 0 ? 'Voir les vidéos & photos' : `Voir les ${photoCount} photos`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onRent(truck.formCategory, truck.formPrefillNote)}
            className="btn-gold-sheen group min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Louer ce camion</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * Heavy-duty rental trucks showcase (SHACMAN F3000 400 & SINOTRUK HOWO 371)
 * with embedded real video playback and multi-angle photo inspection modal.
 */
export function RentalFleetShowcase({ onRentTruck }: RentalFleetShowcaseProps) {
  const [modalState, setModalState] = useState<{
    truck: RentalTruckItem;
    index: number;
  } | null>(null);

  useEffect(() => {
    if (!modalState) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const total = modalState.truck.media.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalState(null);
      } else if (e.key === 'ArrowRight' && total > 1) {
        setModalState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % total } : null,
        );
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setModalState((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + total) % total } : null,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalState]);

  const activeMedia = modalState
    ? modalState.truck.media[modalState.index] ?? modalState.truck.media[0]
    : null;

  return (
    <>
      <div className="mt-10 pt-10 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.12em]">
              Flotte poids lourds · Mines &amp; BTP
            </p>
            <h3 className="font-display-wide text-2xl sm:text-3xl font-bold text-white mt-1.5">
              Camions bennes disponibles en location
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#b0bccb] max-w-md">
            Photos et vidéos réelles de nos camions bennes 8×4 mobilisables sur Likasi, Lubumbashi et Kolwezi.
          </p>
        </div>

        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6" staggerDelay={0.07}>
          {RENTAL_TRUCKS.map((truck) => (
            <StaggerItem key={truck.id} className="flex">
              <RentalTruckCard
                truck={truck}
                onInspect={(t, idx) => setModalState({ truck: t, index: idx })}
                onRent={onRentTruck}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Full Inspection Modal supporting both MP4 Videos & High-Res Photos */}
      <AnimatePresence>
        {modalState && activeMedia && (
          <m.div
            key="rental-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`Inspection — ${modalState.truck.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalState(null)}
            className="fixed inset-0 z-[70] bg-[#02060e]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <m.div
              key="rental-modal-sheet"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-[#050d1a] border border-[#c9a34a]/35 shadow-2xl overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-[#071426]">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#e6d4a3] tracking-wider truncate">
                    Location Poids Lourds · {modalState.truck.axleConfig}
                  </p>
                  <h3 className="font-display-wide text-base sm:text-xl font-bold text-white truncate mt-0.5">
                    {modalState.truck.name}
                  </h3>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-[#cbd5e1] tabular-nums hidden sm:inline">
                    {modalState.index + 1} / {modalState.truck.media.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setModalState(null)}
                    aria-label="Fermer la fenêtre"
                    className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Media Viewport */}
              <div className="relative bg-[#020710] flex items-center justify-center min-h-[260px] sm:min-h-[420px] max-h-[60vh] overflow-hidden">
                {activeMedia.type === 'video' ? (
                  <video
                    key={activeMedia.src}
                    src={activeMedia.src}
                    poster={activeMedia.poster}
                    controls
                    autoPlay
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full max-h-[60vh] object-contain bg-black"
                  />
                ) : (
                  <img
                    key={activeMedia.src}
                    src={activeMedia.src}
                    alt={`${modalState.truck.name} — ${activeMedia.label}`}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[60vh] object-contain"
                  />
                )}

                {modalState.truck.media.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setModalState((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.truck.media.length) %
                                  prev.truck.media.length,
                              }
                            : null,
                        )
                      }
                      aria-label="Média précédent"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-[#050d1a]/85 border border-white/15 hover:border-[#c9a34a]/70 text-white flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setModalState((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index + 1) % prev.truck.media.length,
                              }
                            : null,
                        )
                      }
                      aria-label="Média suivant"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-[#050d1a]/85 border border-white/15 hover:border-[#c9a34a]/70 text-white flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="pointer-events-none absolute inset-x-0 top-0 px-4 py-2 bg-gradient-to-b from-black/75 to-transparent flex items-center justify-between gap-2 text-xs">
                  <span className="text-white/95 font-medium truncate">{activeMedia.label}</span>
                  <span className="font-mono text-[11px] text-[#e6d4a3] tabular-nums shrink-0 sm:hidden">
                    {modalState.index + 1}/{modalState.truck.media.length}
                  </span>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="px-4 sm:px-6 py-3 bg-[#061121] border-t border-white/10 flex items-center gap-2.5 overflow-x-auto">
                {modalState.truck.media.map((item, idx) => {
                  const isCurrent = idx === modalState.index;
                  return (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      onClick={() => setModalState((prev) => (prev ? { ...prev, index: idx } : null))}
                      aria-label={`Afficher ${item.label}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`relative shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-[#e6d4a3] opacity-100'
                          : 'border-white/10 opacity-60 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={item.type === 'video' ? item.poster || item.src : item.src}
                        alt={item.label}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      {item.type === 'video' && (
                        <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                          <Play className="w-4 h-4 text-[#e6d4a3] fill-current" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Spec Footer & Direct Rental Booking CTA */}
              <div className="px-4 py-4 sm:px-6 bg-[#071426] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                    {modalState.truck.summary}
                  </p>
                  <p className="font-mono text-[11px] text-[#9fb0c7] mt-1">
                    {modalState.truck.usage} · Likasi, Lubumbashi &amp; Kolwezi
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const { formCategory, formPrefillNote } = modalState.truck;
                    setModalState(null);
                    onRentTruck(formCategory, formPrefillNote);
                  }}
                  className="btn-gold-sheen group min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Demander un devis location</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
