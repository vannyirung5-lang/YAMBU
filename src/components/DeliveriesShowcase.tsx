import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Images,
  LayoutGrid,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DELIVERED_VEHICLES,
  TOTAL_DELIVERY_PHOTOS,
  VEHICLE_CATEGORY_LABELS,
  type VehicleCategory,
  type VehicleItem,
} from '../data/catalog';
import { JimnyBlueprintGraphic } from './BrandMark';
import { MagneticButton, SpotlightCard } from './MotionPrimitives';

type HomeFilter = 'featured' | VehicleCategory;
type ShowroomFilter = 'all' | VehicleCategory;

interface DeliveriesShowcaseProps {
  onOrderSimilar: (brand: string, model: string) => void;
}

const HOME_MAX_CARDS = 6;

const CATEGORY_ORDER: VehicleCategory[] = ['berline', 'suv', 'familiale', 'utilitaire'];

function getModelOnly(vehicle: VehicleItem): string {
  const escapedBrand = vehicle.brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const stripped = vehicle.title.replace(new RegExp(`^${escapedBrand}\\s+`, 'i'), '').trim();
  return stripped || vehicle.title;
}

interface VehicleCardProps {
  vehicle: VehicleItem;
  onOpenAlbum: (vehicle: VehicleItem, initialPhotoIndex: number) => void;
  failedMap: Record<string, boolean>;
  onImageError: (src: string) => void;
}

function VehicleCard({
  vehicle,
  onOpenAlbum,
  failedMap,
  onImageError,
}: VehicleCardProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = vehicle.photos;
  const totalPhotos = photos.length;
  const currentPhoto = photos[photoIdx] ?? photos[0];
  const hasFailed = !currentPhoto || failedMap[currentPhoto.src];

  const handleCycle = (e: React.MouseEvent, delta: number) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev + delta + totalPhotos) % totalPhotos);
  };

  return (
    <SpotlightCard
      as="article"
      className="w-full rounded-2xl bg-[#050d1a] border border-white/10 hover:border-[#c9a34a]/45 overflow-hidden flex flex-col transition-colors"
    >
      {/* Photo Stage with inline multi-angle preview controls */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#071426] group">
        <button
          type="button"
          onClick={() => onOpenAlbum(vehicle, photoIdx)}
          aria-label={`Ouvrir l'album photo de ${vehicle.title} (${totalPhotos} ${totalPhotos > 1 ? 'photos' : 'photo'})`}
          className="block w-full h-full cursor-pointer focus-visible:outline-none"
        >
          {!hasFailed ? (
            <img
              src={currentPhoto.src}
              alt={`${vehicle.imageAlt} — ${currentPhoto.angle}`}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => onImageError(currentPhoto.src)}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <JimnyBlueprintGraphic />
          )}
        </button>

        {/* Measured bottom contrast scrim for clean media legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030812]/85 via-[#030812]/30 to-transparent"
        />

        {/* Quick inline prev/next buttons on multi-photo vehicles */}
        {totalPhotos > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => handleCycle(e, -1)}
              aria-label="Angle précédent"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#050d1a]/80 border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#050d1a] hover:border-[#c9a34a]/60 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => handleCycle(e, 1)}
              aria-label="Angle suivant"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#050d1a]/80 border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#050d1a] hover:border-[#c9a34a]/60 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Bottom media bar: angle dots + photo count affordance */}
        <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 pointer-events-none">
          {totalPhotos > 1 ? (
            <div className="flex items-center gap-1.5 pointer-events-auto">
              {photos.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIdx(idx);
                  }}
                  aria-label={`Voir la vue ${idx + 1} sur ${totalPhotos}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === photoIdx
                      ? 'w-5 bg-[#e6d4a3]'
                      : 'w-1.5 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => onOpenAlbum(vehicle, photoIdx)}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md bg-[#050d1a]/82 backdrop-blur-sm border border-white/15 px-2 py-1 text-[11px] font-mono text-white/95 hover:border-[#c9a34a]/60 transition-colors cursor-pointer tabular-nums"
          >
            <Images className="w-3 h-3 text-[#e6d4a3]" />
            <span>
              {totalPhotos > 1 ? `${photoIdx + 1}/${totalPhotos} vues` : '1 vue'}
            </span>
          </button>
        </div>
      </div>

      {/* Card Body — Clean Unboxed Metadata */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[11px] text-[#e6d4a3] tracking-wider truncate">
            {vehicle.plate} · {vehicle.color}
          </p>
          <h3 className="font-display-wide text-base sm:text-lg font-bold text-white mt-1.5 leading-snug">
            {vehicle.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#b0bccb] mt-2 leading-relaxed line-clamp-2">
            {vehicle.summary}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
          <span className="text-[#9fb0c7] truncate">{vehicle.originNote}</span>
          <button
            type="button"
            onClick={() => onOpenAlbum(vehicle, photoIdx)}
            className="inline-flex items-center gap-1 font-semibold text-[#e6d4a3] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{totalPhotos > 1 ? `Album (${totalPhotos})` : 'Voir'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </SpotlightCard>
  );
}

interface VehicleAlbumModalProps {
  vehicle: VehicleItem | null;
  initialIndex: number;
  onClose: () => void;
  onOrderSimilar: (brand: string, model: string) => void;
}

function VehicleAlbumModal({
  vehicle,
  initialIndex,
  onClose,
  onOrderSimilar,
}: VehicleAlbumModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [vehicle?.id, initialIndex]);

  useEffect(() => {
    if (!vehicle) return;
    const total = vehicle.photos.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight' && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [vehicle, onClose]);

  const total = vehicle?.photos.length ?? 0;
  const activePhoto = vehicle?.photos[activeIndex] ?? vehicle?.photos[0];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || total <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      setActiveIndex((prev) =>
        delta < 0 ? (prev + 1) % total : (prev - 1 + total) % total,
      );
    }
  };

  return (
    <AnimatePresence>
      {vehicle && activePhoto && (
        <m.div
          key="vehicle-album-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Album photo — ${vehicle.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-[#02060e]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <m.div
            key="vehicle-album-sheet"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl bg-[#050d1a] border border-[#c9a34a]/35 shadow-2xl overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-[#071426]">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#e6d4a3] tracking-wider truncate">
                  {vehicle.plate} · {VEHICLE_CATEGORY_LABELS[vehicle.category]} · {vehicle.color}
                </p>
                <h3 className="font-display-wide text-base sm:text-xl font-bold text-white truncate mt-0.5">
                  {vehicle.title}
                </h3>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {total > 1 && (
                  <span className="font-mono text-xs text-[#cbd5e1] tabular-nums hidden sm:inline">
                    {activeIndex + 1} / {total}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer l'album photo"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Photo Viewport */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative bg-[#020710] flex items-center justify-center min-h-[260px] sm:min-h-[420px] max-h-[60vh] overflow-hidden select-none"
            >
              <AnimatePresence mode="wait">
                <m.img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={`${vehicle.imageAlt} — ${activePhoto.angle}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.2 }}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[60vh] object-contain"
                />
              </AnimatePresence>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                    aria-label="Photo précédente"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#050d1a]/85 border border-white/15 hover:border-[#c9a34a]/70 text-white flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                    aria-label="Photo suivante"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#050d1a]/85 border border-white/15 hover:border-[#c9a34a]/70 text-white flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Angle Caption Bar */}
              <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-center justify-between gap-3 text-xs">
                <span className="text-white/95 font-medium truncate">
                  {activePhoto.angle}
                </span>
                <span className="font-mono text-[11px] text-[#e6d4a3] tabular-nums shrink-0 sm:hidden">
                  {activeIndex + 1}/{total}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip (Multi-angle vehicles) */}
            {total > 1 && (
              <div className="px-4 sm:px-6 py-3 bg-[#061121] border-t border-white/10 flex items-center gap-2.5 overflow-x-auto">
                {vehicle.photos.map((photo, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Afficher ${photo.angle}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-[#e6d4a3] opacity-100 scale-[1.02]'
                          : 'border-white/10 opacity-60 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.angle}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Footer Details & Direct Order Conversion CTA */}
            <div className="px-4 py-4 sm:px-6 bg-[#071426] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                  {vehicle.summary}
                </p>
                <p className="font-mono text-[11px] text-[#9fb0c7] mt-1">
                  Livraison vérifiée · {vehicle.originNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOrderSimilar(vehicle.brand, getModelOnly(vehicle))}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Commander un modèle similaire</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function DeliveriesShowcase({ onOrderSimilar }: DeliveriesShowcaseProps) {
  const [homeFilter, setHomeFilter] = useState<HomeFilter>('featured');
  const [showroomOpen, setShowroomOpen] = useState(false);
  const [showroomFilter, setShowroomFilter] = useState<ShowroomFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [albumState, setAlbumState] = useState<{
    vehicle: VehicleItem;
    initialIndex: number;
  } | null>(null);
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});

  const categoryCounts = useMemo(() => {
    const counts: Record<VehicleCategory, number> = {
      berline: 0,
      suv: 0,
      familiale: 0,
      utilitaire: 0,
    };
    for (const v of DELIVERED_VEHICLES) {
      counts[v.category] += 1;
    }
    return counts;
  }, []);

  const homeFeaturedVehicles = useMemo(
    () => DELIVERED_VEHICLES.filter((v) => v.featuredOnHome),
    [],
  );

  const homeVisibleVehicles = useMemo(() => {
    if (homeFilter === 'featured') {
      return homeFeaturedVehicles.slice(0, HOME_MAX_CARDS);
    }
    return DELIVERED_VEHICLES.filter((v) => v.category === homeFilter).slice(
      0,
      HOME_MAX_CARDS,
    );
  }, [homeFilter, homeFeaturedVehicles]);

  const homeCategoryTotal =
    homeFilter === 'featured'
      ? DELIVERED_VEHICLES.length
      : categoryCounts[homeFilter];

  const showroomFilteredVehicles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DELIVERED_VEHICLES.filter((v) => {
      if (showroomFilter !== 'all' && v.category !== showroomFilter) {
        return false;
      }
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.plate.toLowerCase().includes(q) ||
        v.color.toLowerCase().includes(q) ||
        v.originNote.toLowerCase().includes(q)
      );
    });
  }, [showroomFilter, searchQuery]);

  // Lock body scroll when either Showroom or Album overlay is open
  useEffect(() => {
    if (!showroomOpen && !albumState) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showroomOpen, albumState]);

  // Close Showroom on Escape only when Album lightbox isn't open
  useEffect(() => {
    if (!showroomOpen || albumState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowroomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showroomOpen, albumState]);

  const openShowroom = (initialCat: ShowroomFilter = 'all') => {
    setShowroomFilter(initialCat);
    setSearchQuery('');
    setShowroomOpen(true);
  };

  const handleOpenAlbum = (vehicle: VehicleItem, initialIndex: number) => {
    setAlbumState({ vehicle, initialIndex });
  };

  const handleOrderFromAlbum = (brand: string, model: string) => {
    setAlbumState(null);
    setShowroomOpen(false);
    onOrderSimilar(brand, model);
  };

  const handleImageError = (src: string) => {
    setFailedMap((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const homeTabs: Array<{ key: HomeFilter; label: string }> = [
    { key: 'featured', label: `Sélection phare (${homeFeaturedVehicles.length})` },
    { key: 'berline', label: `Berlines (${categoryCounts.berline})` },
    { key: 'suv', label: `SUV & 4x4 (${categoryCounts.suv})` },
    { key: 'familiale', label: `Familiales (${categoryCounts.familiale})` },
    { key: 'utilitaire', label: `Camions (${categoryCounts.utilitaire})` },
  ];

  const showroomTabs: Array<{ key: ShowroomFilter; label: string }> = [
    { key: 'all', label: `Tout voir (${DELIVERED_VEHICLES.length})` },
    ...CATEGORY_ORDER.map((cat) => ({
      key: cat as ShowroomFilter,
      label: `${VEHICLE_CATEGORY_LABELS[cat]} (${categoryCounts[cat]})`,
    })),
  ];

  return (
    <>
      {/* ===================================================================
          HOMEPAGE CURATED SHOWCASE (#realisations — 6 CARDS MAX, ZERO CLUTTER)
          =================================================================== */}
      <section
        id="realisations"
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#071426]/60 border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header & Proof Stats */}
          <div
            data-reveal-head
            className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                Preuves de livraisons · Haut-Katanga &amp; Lualaba
              </p>
              <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2">
                Véhicules commandés &amp; livrés
              </h2>
              <div
                data-reveal-line
                className="mt-4 h-[2px] w-28 bg-gradient-to-r from-[#c9a34a] to-transparent"
              />
              {/* Unboxed quantitative trust line (zero pill clutter) */}
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#cbd5e1] tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#e6d4a3] shrink-0" />
                  <span>{DELIVERED_VEHICLES.length} véhicules authentifiés</span>
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>{TOTAL_DELIVERY_PHOTOS} photos réelles multi-angles</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>Plaques de transit IT YAMBU vérifiables</span>
              </div>
            </div>

            {/* Interactive Category Tabs */}
            <div
              role="group"
              aria-label="Filtrer les véhicules livrés"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#050d1a] border border-white/10 self-start"
            >
              {homeTabs.map((tab) => {
                const active = homeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setHomeFilter(tab.key)}
                    className={`relative px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                      active ? 'text-[#050d1a]' : 'text-[#cbd5e1] hover:text-white'
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="gallery-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] shadow-[0_4px_14px_-4px_rgba(201,163,74,0.65)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curated 6-Card Grid (Never overflows the homepage) */}
          <m.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {homeVisibleVehicles.map((vehicle) => (
                <m.div
                  key={vehicle.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex"
                >
                  <VehicleCard
                    vehicle={vehicle}
                    onOpenAlbum={handleOpenAlbum}
                    failedMap={failedMap}
                    onImageError={handleImageError}
                  />
                </m.div>
              ))}
            </AnimatePresence>
          </m.div>

          {/* Dedicated Full Showroom Invitation Bar */}
          <div className="mt-10 rounded-2xl bg-[#050d1a] border border-[#c9a34a]/30 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.14em] tabular-nums">
                Showroom complet · {DELIVERED_VEHICLES.length} livraisons clients · 4 catégories
              </p>
              <h3 className="font-display-wide text-xl sm:text-2xl font-bold text-white mt-1.5">
                {homeFilter === 'featured'
                  ? `Explorez l'ensemble de nos ${DELIVERED_VEHICLES.length} véhicules déjà livrés`
                  : homeCategoryTotal > HOME_MAX_CARDS
                    ? `Voir les ${homeCategoryTotal} véhicules livrés en ${VEHICLE_CATEGORY_LABELS[homeFilter]}`
                    : `Parcourez les ${DELIVERED_VEHICLES.length} dossiers clients de notre showroom`}
              </h3>
              <p className="text-xs sm:text-sm text-[#b0bccb] mt-2 leading-relaxed">
                Pour garder une navigation fluide, nous présentons ici un aperçu sélectionné. Ouvrez le showroom pour filtrer par catégorie, rechercher par marque ou plaque <span className="text-white font-medium">IT YAMBU</span> et inspecter chaque album multi-angles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <MagneticButton
                type="button"
                onClick={() =>
                  openShowroom(homeFilter === 'featured' ? 'all' : homeFilter)
                }
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>
                  {homeFilter !== 'featured' && homeCategoryTotal > HOME_MAX_CARDS
                    ? `Voir les ${homeCategoryTotal} en showroom`
                    : `Ouvrir le showroom (${DELIVERED_VEHICLES.length})`}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          FULL-SCREEN INTERACTIVE SHOWROOM OVERLAY (28 VEHICLES + SEARCH)
          =================================================================== */}
      <AnimatePresence>
        {showroomOpen && (
          <m.div
            key="showroom-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Showroom complet des véhicules livrés"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[55] bg-[#040a15]/96 backdrop-blur-md flex flex-col"
          >
            {/* Sticky Showroom Toolbar */}
            <div className="shrink-0 bg-[#050d1a] border-b border-[#c9a34a]/25 px-4 sm:px-6 lg:px-8 py-4">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#e6d4a3] tracking-[0.16em] tabular-nums">
                      Showroom officiel · {showroomFilteredVehicles.length} sur{' '}
                      {DELIVERED_VEHICLES.length} véhicules · {TOTAL_DELIVERY_PHOTOS} photos
                    </p>
                    <h2 className="font-display-wide text-lg sm:text-2xl font-bold text-white truncate mt-0.5">
                      Véhicules achetés &amp; livrés pour nos clients
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowroomOpen(false)}
                    aria-label="Fermer le showroom"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b2345]/70 hover:border-[#c9a34a]/60 px-3.5 py-2.5 text-xs font-semibold text-white cursor-pointer shrink-0 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span className="hidden sm:inline">Fermer</span>
                  </button>
                </div>

                {/* Search + Category Controls */}
                <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  {/* Search input */}
                  <div className="relative w-full lg:max-w-xs">
                    <Search className="w-4 h-4 text-[#9fb0c7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Rechercher marque, modèle, plaque IT..."
                      aria-label="Rechercher un véhicule livré"
                      className="w-full rounded-xl bg-[#071426] border border-white/15 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-white placeholder:text-[#9fb0c7] focus:border-[#c9a34a] focus:outline-none transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Effacer la recherche"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-[#9fb0c7] hover:text-white flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Category Tabs */}
                  <div
                    role="group"
                    aria-label="Filtrer par catégorie dans le showroom"
                    className="flex items-center gap-1 p-1 rounded-xl bg-[#071426] border border-white/10 overflow-x-auto"
                  >
                    {showroomTabs.map((tab) => {
                      const active = showroomFilter === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setShowroomFilter(tab.key)}
                          className={`relative px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                            active ? 'text-[#050d1a]' : 'text-[#cbd5e1] hover:text-white'
                          }`}
                        >
                          {active && (
                            <m.span
                              layoutId="showroom-filter-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Scrollable Vehicle Grid */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <div className="max-w-7xl mx-auto">
                {showroomFilteredVehicles.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {showroomFilteredVehicles.map((vehicle) => (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        onOpenAlbum={handleOpenAlbum}
                        failedMap={failedMap}
                        onImageError={handleImageError}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#071426] border border-white/10 p-10 text-center max-w-lg mx-auto my-12">
                    <p className="font-display-wide text-lg font-bold text-white">
                      Aucun véhicule trouvé pour « {searchQuery} »
                    </p>
                    <p className="text-sm text-[#b0bccb] mt-2">
                      Essayez un autre modèle (ex. Mazda, Mercedes, Raum, Fuso) ou réinitialisez les filtres.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setShowroomFilter('all');
                      }}
                      className="mt-5 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] cursor-pointer"
                    >
                      Afficher les {DELIVERED_VEHICLES.length} véhicules
                    </button>
                  </div>
                )}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* ===================================================================
          MULTI-PHOTO ALBUM LIGHTBOX (KEYBOARD + SWIPE + THUMBNAILS)
          =================================================================== */}
      <VehicleAlbumModal
        vehicle={albumState?.vehicle ?? null}
        initialIndex={albumState?.initialIndex ?? 0}
        onClose={() => setAlbumState(null)}
        onOrderSimilar={handleOrderFromAlbum}
      />
    </>
  );
}
