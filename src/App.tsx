import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, LazyMotion, MotionConfig, domMax, m } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BRANDS,
  COMPANY,
  CORRIDOR_STEPS,
  DELIVERED_VEHICLES,
  FAQ_ITEMS,
  HERO_VEHICLE_IMAGE,
  MARKETS,
  PART_CATEGORIES,
  RENTAL_OPTIONS,
} from './data/catalog';
import {
  BrandIcon,
  JimnyBlueprintGraphic,
  PartCategoryVisual,
  PaymentBadgeIcon,
  YambuLogo,
} from './components/BrandMark';
import { CommercialForms, type FormTabKey } from './components/CommercialForms';
import { ReviewsSection } from './components/ReviewsSection';
import { LegalModal, LightboxModal, WhatsAppModal } from './components/Modals';
import {
  MagneticButton,
  ScrollIndicator,
  ScrollProgressBar,
  SpotlightCard,
} from './components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const Corridor3D = lazy(() => import('./components/Corridor3D'));

type GalleryFilter = 'all' | 'berline' | 'utilitaire';

const NAV_ITEMS = [
  { href: '#vehicules', id: 'vehicules', label: 'Marchés' },
  { href: '#realisations', id: 'realisations', label: 'Livrés' },
  { href: '#transport', id: 'transport', label: 'Corridor 3D' },
  { href: '#location', id: 'location', label: 'Location' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

const DRAWER_LINKS = [
  { href: '#accueil', num: '01', label: 'Accueil' },
  { href: '#marques', num: '02', label: 'Marques automobiles' },
  { href: '#vehicules', num: '03', label: '8 marchés mondiaux' },
  { href: '#realisations', num: '04', label: 'Véhicules livrés' },
  { href: '#transport', num: '05', label: 'Corridor 3D Dar → RDC' },
  { href: '#pieces', num: '06', label: 'Pièces détachées' },
  { href: '#location', num: '07', label: 'Location de véhicules' },
  { href: '#faq', num: '08', label: 'Questions fréquentes' },
  { href: '#contact', num: '09', label: 'Contact & Siège' },
];

const PAYMENT_METHODS = [
  { id: 'visa' as const, label: 'Visa', sub: 'Carte bancaire' },
  { id: 'mc' as const, label: 'Mastercard', sub: 'Carte bancaire' },
  { id: 'swift' as const, label: 'Virement SWIFT', sub: 'Banque intl.' },
  { id: 'mpesa' as const, label: 'M-Pesa', sub: 'Mobile Money' },
  { id: 'airtel' as const, label: 'Airtel Money', sub: 'Mobile Money' },
  { id: 'orange' as const, label: 'Orange Money', sub: 'Mobile Money' },
];

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>('');
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [activeCorridorStep, setActiveCorridorStep] = useState(0);
  const [corridorJump, setCorridorJump] = useState<{ stepIdx: number; nonce: number } | null>(null);
  const [shouldMount3D, setShouldMount3D] = useState(false);

  const [formTab, setFormTab] = useState<FormTabKey>('vehicule');
  const [prefillBrand, setPrefillBrand] = useState('');
  const [prefillCountry, setPrefillCountry] = useState('');
  const [prefillPart, setPrefillPart] = useState('');

  const [waMessage, setWaMessage] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    caption: string;
    alt: string;
  } | null>(null);
  const [legalOpen, setLegalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const appRootRef = useRef<HTMLDivElement | null>(null);
  const transportSectionRef = useRef<HTMLElement | null>(null);
  const marketsCounterRef = useRef<HTMLSpanElement | null>(null);

  // Sync dynamic canonical URL in browser
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, []);

  // Smart sticky navbar compression on scroll (updates state only on threshold crossing)
  useEffect(() => {
    let lastState = window.scrollY > 24;
    setScrolled(lastState);
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next !== lastState) {
        lastState = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section spy for desktop navigation indicator
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNavId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Lazy-load Three.js 3D corridor when user approaches #transport
  useEffect(() => {
    const el = transportSectionRef.current;
    if (!el || shouldMount3D) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount3D(true);
          obs.disconnect();
        }
      },
      { rootMargin: '360px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shouldMount3D]);

  // Close mobile drawer on Escape & lock background scroll while open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  // GSAP + ScrollTrigger Motion Choreography (strictly cleaned up via gsap.context)
  useEffect(() => {
    const root = appRootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. HERO TIMELINE (WEBLOVED sequenced reveal + SANS LIMITES masked wipe & counter)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .from('[data-hero-eyebrow]', { y: 14, opacity: 0, duration: 0.5 })
        .from(
          '[data-hero-line]',
          { yPercent: 108, opacity: 0, duration: 0.72, stagger: 0.09 },
          '-=0.3',
        )
        .from('[data-hero-copy]', { y: 18, opacity: 0, duration: 0.58 }, '-=0.42')
        .from(
          '[data-hero-cta]',
          { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 },
          '-=0.38',
        )
        .fromTo(
          '[data-hero-frame]',
          { clipPath: 'inset(0% 0% 100% 0% round 16px)', opacity: 0.4 },
          { clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1, duration: 0.92, ease: 'power4.out' },
          0.14,
        )
        .fromTo(
          '[data-hero-img]',
          { scale: 1.1 },
          { scale: 1.0, duration: 1.15, ease: 'power3.out' },
          0.14,
        )
        .from(
          '[data-hero-kpi]',
          { y: 18, opacity: 0, duration: 0.52, stagger: 0.07 },
          '-=0.55',
        );

      // Animated "8 marchés" counter (SANS LIMITES pattern)
      if (marketsCounterRef.current) {
        const counterObj = { val: 1 };
        gsap.to(counterObj, {
          val: 8,
          duration: 1.15,
          delay: 0.35,
          ease: 'power2.out',
          onUpdate: () => {
            if (marketsCounterRef.current) {
              marketsCounterRef.current.textContent = String(Math.round(counterObj.val));
            }
          },
        });
      }

      // 2. DESKTOP-ONLY SUBTLE PARALLAX DEPTH (zero overhead on mobile)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to('[data-hero-frame]', {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: '#accueil',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      });

      // 3. SECTION HEADINGS & EDITORIAL LINE REVEALS
      gsap.utils.toArray<HTMLElement>('[data-reveal-head]').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal-line]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      // 4. CONTROLLED STAGGER REVEALS FOR CARD GRIDS
      gsap.utils.toArray<HTMLElement>('[data-reveal-grid]').forEach((grid) => {
        const cards = grid.querySelectorAll<HTMLElement>('[data-reveal-card]');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.58,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 5. GEOMETRIC CLIP-PATH REVEALS ON SPARE PARTS MEDIA FRAMES
      gsap.utils.toArray<HTMLElement>('[data-clip-media]').forEach((mediaEl) => {
        gsap.fromTo(
          mediaEl,
          { clipPath: 'inset(10% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: mediaEl,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToForm = (tab: FormTabKey) => {
    setFormTab(tab);
    document.getElementById('demande')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectBrand = (brand: string) => {
    setPrefillBrand(brand);
    scrollToForm('vehicule');
  };

  const handleSelectMarket = (country: string) => {
    setPrefillCountry(country);
    scrollToForm('vehicule');
  };

  const handleSelectPart = (part: string) => {
    setPrefillPart(part);
    scrollToForm('pieces');
  };

  const handleOpenDefaultWa = (type: 'general' | 'location') => {
    const text =
      type === 'location'
        ? "Bonjour YAMBU'S BUSINESS SARL, je souhaite réserver un véhicule en location (Likasi / Lubumbashi / Kolwezi)."
        : "Bonjour YAMBU'S BUSINESS SARL, je souhaite obtenir des informations sur vos services automobiles.";
    setWaMessage(text);
  };

  const handleCorridorStepClick = (idx: number) => {
    setActiveCorridorStep(idx);
    setCorridorJump({ stepIdx: idx, nonce: Date.now() });
  };

  const filteredVehicles = DELIVERED_VEHICLES.filter((v) =>
    galleryFilter === 'all' ? true : v.category === galleryFilter,
  );

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div ref={appRootRef} className="min-h-screen pb-24 lg:pb-0">
        {/* Top gold hairline scroll progress indicator */}
        <ScrollProgressBar />

        {/* =====================================================================
            TOP BAR — SMART STICKY 3-ZONE NAVIGATION
            ===================================================================== */}
        <header
          className={`sticky top-0 z-40 transition-all duration-300 border-b ${
            scrolled
              ? 'bg-[#050d1a]/95 backdrop-blur-md border-[#c9a34a]/25 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.9)]'
              : 'bg-[#050d1a]/88 backdrop-blur-md border-white/10'
          }`}
        >
          <div
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8 transition-[height] duration-300 ${
              scrolled ? 'h-14' : 'h-16'
            }`}
          >
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#accueil"
              className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
            >
              <YambuLogo className="h-8 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <span className="font-display-wide font-bold text-sm sm:text-base tracking-wide text-white group-hover:text-[#e6d4a3] transition-colors">
                {COMPANY.shortName}
              </span>
            </a>

            {/* Zone 2: 5 Single-Line Navigation Links with active sliding underline */}
            <nav
              aria-label="Navigation principale"
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#b0bccb]"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`nav-link-line relative whitespace-nowrap shrink-0 py-1.5 transition-colors ${
                      isActive ? 'text-white' : 'hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <m.span
                        layoutId="nav-active-line"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#c9a34a] to-[#f4e4b5]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <MagneticButton
                href="#demande"
                onClick={() => setFormTab('vehicule')}
                className="hidden sm:inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
              >
                Commander
              </MagneticButton>
              <m.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setDrawerOpen(true)}
                aria-label="Ouvrir le menu de navigation"
                aria-expanded={drawerOpen}
                aria-controls="mobile-drawer"
                className="lg:hidden w-10 h-10 rounded-xl border border-white/15 bg-[#0b2345]/80 flex items-center justify-center text-white cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </m.button>
            </div>
          </div>
        </header>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <m.div
              key="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="fixed inset-0 z-50 bg-[#030812]/80 backdrop-blur-sm lg:hidden"
              onClick={() => setDrawerOpen(false)}
            >
              <m.div
                id="mobile-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Menu de navigation"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
                className="ml-auto h-full w-full max-w-sm bg-[#050d1a] border-l border-[#c9a34a]/25 flex flex-col justify-between p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#e6d4a3]">NAVIGATION</span>
                  <m.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Fermer le menu"
                    className="w-11 h-11 rounded-xl border border-white/15 bg-[#0b2345]/60 flex items-center justify-center text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </m.button>
                </div>

                <nav className="flex flex-col gap-2.5 my-auto">
                  {DRAWER_LINKS.map((item, idx) => (
                    <m.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + idx * 0.035,
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setDrawerOpen(false)}
                      className="font-display-wide text-xl font-bold text-white hover:text-[#e6d4a3] py-1 flex items-center gap-3 transition-colors"
                    >
                      <span className="font-mono text-xs text-[#c9a34a]">{item.num}</span>
                      <span>{item.label}</span>
                    </m.a>
                  ))}
                </nav>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#b0bccb]">
                  <span>Likasi · Lubumbashi · Kolwezi</span>
                  <a href={`tel:${COMPANY.phones[0].tel}`} className="text-[#e6d4a3] font-semibold">
                    {COMPANY.phones[0].display}
                  </a>
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>

        <main>
          {/* ===================================================================
              1. HERO — CINEMATIC SEQUENCED REVEAL + AMBIENT DEPTH + 4-KPI ROW
              =================================================================== */}
          <section
            id="accueil"
            className="relative py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-hidden"
            style={{
              background:
                'radial-gradient(ellipse 70% 55% at 72% 45%, rgba(21, 87, 166, 0.22) 0%, rgba(5, 13, 26, 0.96) 76%)',
            }}
          >
            {/* Subtle ambient depth orbs (GPU transform drift only) */}
            <div
              aria-hidden="true"
              className="hero-ambient-orb pointer-events-none absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full blur-3xl opacity-70"
              style={{
                background:
                  'radial-gradient(circle, rgba(201,163,74,0.16) 0%, rgba(21,87,166,0.14) 48%, transparent 72%)',
              }}
            />

            <div className="relative max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <p
                    data-hero-eyebrow
                    className="font-mono text-xs tracking-[0.14em] text-[#e6d4a3] mb-4"
                  >
                    Likasi · Lubumbashi · Kolwezi · République démocratique du Congo
                  </p>

                  <h1 className="font-display-wide font-extrabold text-[clamp(2.25rem,4.2vw,3.75rem)] text-white leading-[1.06]">
                    <span className="block overflow-hidden pb-1">
                      <span data-hero-line className="block">
                        Votre prochain
                      </span>
                    </span>
                    <span className="block overflow-hidden pb-1">
                      <span data-hero-line className="block">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6d4a3] via-[#c9a34a] to-white">
                          véhicule
                        </span>{' '}
                        commence ici.
                      </span>
                    </span>
                  </h1>

                  <p
                    data-hero-copy
                    className="mt-5 text-base text-[#cbd5e1] max-w-xl leading-relaxed"
                  >
                    De l&apos;achat international sur 8 marchés jusqu&apos;à l&apos;acheminement depuis Dar es Salaam via Mokambo vers{' '}
                    <strong className="text-white">Lubumbashi, Likasi et Kolwezi</strong>,{' '}
                    <strong className="text-white">{COMPANY.name}</strong> vous accompagne de bout en bout.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <div data-hero-cta>
                      <MagneticButton
                        type="button"
                        onClick={() => scrollToForm('vehicule')}
                        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                      >
                        <span>Commander un véhicule</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </MagneticButton>
                    </div>
                    <div data-hero-cta>
                      <MagneticButton
                        href="#realisations"
                        strength={0.16}
                        className="inline-flex items-center justify-center rounded-xl border border-[#e6d4a3]/35 bg-[#0b2345]/50 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#e6d4a3] transition-colors whitespace-nowrap"
                      >
                        Voir nos véhicules livrés
                      </MagneticButton>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col">
                  <div
                    data-hero-frame
                    className="flex-1 rounded-2xl overflow-hidden border border-white/10 bg-[#071426] flex flex-col shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
                  >
                    <div className="relative w-full aspect-[16/10] sm:aspect-[16/10] lg:flex-1 bg-[#050d1a] overflow-hidden">
                      {!failedImages['hero'] ? (
                        <img
                          data-hero-img
                          src={HERO_VEHICLE_IMAGE}
                          alt="MINI Cooper Countryman blanche toit noir — livraison YAMBU'S BUSINESS SARL"
                          width={1280}
                          height={720}
                          fetchPriority="high"
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, hero: true }))}
                          className="w-full h-full object-cover object-center will-change-transform"
                        />
                      ) : (
                        <JimnyBlueprintGraphic />
                      )}
                    </div>
                    <div className="px-4 py-3.5 sm:px-5 sm:py-4 bg-[#061121] border-t border-white/10">
                      <div className="font-mono text-[11px] text-[#e6d4a3] tracking-wider">
                        IT 5616 YAMBU · Livraison client Haut-Katanga
                      </div>
                      <div className="font-display-wide text-sm sm:text-base font-bold text-white mt-0.5">
                        MINI Cooper Countryman · Blanc &amp; Toit Noir
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full-width 4-KPI strip below Hero split + Animated Scroll Indicator */}
              <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div data-hero-kpi>
                  <div className="font-display-wide font-bold text-xl text-[#e6d4a3] tabular-nums">
                    <span ref={marketsCounterRef}>8</span> marchés
                  </div>
                  <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                    Japon, Chine, Dubaï, Corée du Sud, UK…
                  </p>
                </div>
                <div data-hero-kpi>
                  <div className="font-display-wide font-bold text-xl text-white">
                    Dar es Salaam → RDC
                  </div>
                  <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                    Corridor sécurisé via la douane de Mokambo
                  </p>
                </div>
                <div data-hero-kpi>
                  <div className="font-display-wide font-bold text-xl text-[#e6d4a3]">
                    Toutes marques
                  </div>
                  <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                    Berlines, 4x4, MPV, poids lourds &amp; pièces
                  </p>
                </div>
                <div data-hero-kpi>
                  <div className="font-display-wide font-bold text-xl text-white">
                    Facture officielle
                  </div>
                  <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                    Règlements vérifiables en USD et CDF
                  </p>
                </div>
              </div>

              <div className="mt-8 hidden sm:flex justify-center">
                <ScrollIndicator targetId="marques" />
              </div>
            </div>
          </section>

          {/* ===================================================================
              PURE CSS MARQUEE (ZERO JS OVERHEAD, REDUCED-MOTION SAFE)
              =================================================================== */}
          <div
            aria-hidden="true"
            className="py-4 border-b border-[#c9a34a]/20 bg-[#071426] overflow-hidden select-none"
          >
            <div className="animate-marquee font-display-wide text-xl sm:text-3xl font-bold uppercase tracking-wider">
              {[...MARKETS, ...MARKETS].map((market, i) => (
                <React.Fragment key={`${market.code}-${i}`}>
                  <span className={i % 2 === 0 ? 'text-white' : 'text-stroke-gold'}>
                    {market.name}
                  </span>
                  <span className="text-[#c9a34a]">✦</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* ===================================================================
              2. CONSTRUCTEURS SOURCÉS SUR COMMANDE
              =================================================================== */}
          <section
            id="marques"
            className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#071426]/45 border-b border-white/10"
          >
            <div className="max-w-7xl mx-auto">
              <div
                data-reveal-head
                className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
              >
                <div>
                  <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                    Constructeurs internationaux
                  </p>
                  <h2 className="font-display-wide font-bold text-2xl sm:text-4xl text-white mt-2">
                    Toutes les grandes marques sourcées sur commande
                  </h2>
                  <div
                    data-reveal-line
                    className="mt-4 h-[2px] w-24 bg-gradient-to-r from-[#c9a34a] to-transparent"
                  />
                </div>
                <p className="text-sm text-[#b0bccb] max-w-md">
                  Sélectionnez une marque pour pré-remplir directement votre demande de véhicule ou de pièces détachées.
                </p>
              </div>

              <div
                data-reveal-grid
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5"
              >
                {BRANDS.map((brand) => (
                  <div key={brand} data-reveal-card>
                    <SpotlightCard
                      as="button"
                      type="button"
                      onClick={() => handleSelectBrand(brand)}
                      className="group w-full rounded-xl bg-[#071426] border border-white/10 hover:border-[#c9a34a]/60 p-4 flex flex-col items-center justify-center gap-3 cursor-pointer"
                    >
                      <div className="transition-transform duration-300 group-hover:scale-110">
                        <BrandIcon brand={brand} />
                      </div>
                      <span className="font-display-wide text-xs font-bold tracking-wider uppercase text-white group-hover:text-[#e6d4a3] transition-colors">
                        {brand}
                      </span>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===================================================================
              3. SERVICE 01 — 8 MARCHÉS INTERNATIONAUX
              =================================================================== */}
          <section id="vehicules" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div data-reveal-head className="grid lg:grid-cols-12 gap-6 items-end mb-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                    01. Achat &amp; Commande Internationale
                  </p>
                  <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2 leading-tight">
                    Huit marchés mondiaux à votre portée
                  </h2>
                  <div
                    data-reveal-line
                    className="mt-4 h-[2px] w-28 bg-gradient-to-r from-[#c9a34a] to-transparent"
                  />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-[#b0bccb] leading-relaxed">
                    Sélectionnez un pays source pour lancer une recherche calibrée selon vos exigences mécaniques et votre budget.
                  </p>
                </div>
              </div>

              <div
                data-reveal-grid
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              >
                {MARKETS.map((market) => (
                  <div key={market.code} data-reveal-card className="flex">
                    <SpotlightCard
                      as="button"
                      type="button"
                      onClick={() => handleSelectMarket(market.name)}
                      className="group w-full text-left rounded-2xl bg-[#071426] border border-white/10 hover:border-[#c9a34a]/55 p-6 flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-xs text-[#e6d4a3] tabular-nums">
                            {market.num} · {market.code}
                          </span>
                          <span
                            className="w-8 h-px bg-[#c9a34a]/50 transition-all duration-300 group-hover:w-12 group-hover:bg-[#e6d4a3]"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="font-display-wide text-xl font-bold text-white group-hover:text-[#e6d4a3] transition-colors">
                          {market.name}
                        </h3>
                        <p className="text-sm text-[#b0bccb] mt-2 leading-relaxed">
                          {market.description}
                        </p>
                      </div>
                      <div className="mt-6 text-xs font-semibold text-[#e6d4a3] inline-flex items-center gap-1.5">
                        <span>Commander depuis ce marché</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===================================================================
              4. GALERIE — 7 VÉHICULES LIVRÉS (FILTRES LUMINEUX + TRANSITIONS FLUIDES)
              =================================================================== */}
          <section
            id="realisations"
            className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#071426]/60 border-y border-white/10"
          >
            <div className="max-w-7xl mx-auto">
              <div
                data-reveal-head
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
              >
                <div>
                  <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                    Réalisations clients · Haut-Katanga &amp; Lualaba
                  </p>
                  <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2">
                    Véhicules commandés &amp; livrés
                  </h2>
                  <div
                    data-reveal-line
                    className="mt-4 h-[2px] w-28 bg-gradient-to-r from-[#c9a34a] to-transparent"
                  />
                </div>

                {/* Segmented filter controls with WEBLOVED sliding gold pill */}
                <div
                  role="group"
                  aria-label="Filtrer les véhicules livrés"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#050d1a] border border-white/10 self-start"
                >
                  {[
                    { key: 'all' as const, label: 'Tout voir (7)' },
                    { key: 'berline' as const, label: 'Berlines & SUV (5)' },
                    { key: 'utilitaire' as const, label: '4x4 & Poids Lourds (2)' },
                  ].map((f) => {
                    const active = galleryFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setGalleryFilter(f.key)}
                        className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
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
                        <span className="relative z-10">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <m.div
                layout
                className={`grid gap-6 ${
                  galleryFilter === 'utilitaire'
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {filteredVehicles.map((vehicle) => {
                    const isWideFeature = galleryFilter === 'all' && vehicle.featured;
                    const hasImage = Boolean(vehicle.imageSrc) && !failedImages[vehicle.id];

                    if (isWideFeature) {
                      return (
                        <m.div
                          key={vehicle.id}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                          className="md:col-span-2 lg:col-span-3"
                        >
                          <SpotlightCard
                            as="article"
                            className="rounded-2xl bg-[#050d1a] border border-white/10 p-5 grid sm:grid-cols-12 gap-6 items-center"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                vehicle.imageSrc &&
                                setLightboxItem({
                                  src: vehicle.imageSrc,
                                  caption: `${vehicle.title} — ${vehicle.plate}`,
                                  alt: vehicle.imageAlt,
                                })
                              }
                              className="sm:col-span-5 block w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#071426] cursor-pointer group"
                            >
                              {hasImage && vehicle.imageSrc ? (
                                <img
                                  src={vehicle.imageSrc}
                                  alt={vehicle.imageAlt}
                                  width={800}
                                  height={600}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedImages((prev) => ({ ...prev, [vehicle.id]: true }))
                                  }
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <JimnyBlueprintGraphic />
                              )}
                            </button>

                            <div className="sm:col-span-7">
                              <p className="font-mono text-xs text-[#e6d4a3] tracking-wider">
                                {vehicle.plate} · {vehicle.originNote}
                              </p>
                              <h3 className="font-display-wide text-2xl font-bold text-white mt-2">
                                {vehicle.title}
                              </h3>
                              <p className="text-sm text-[#b0bccb] mt-3 leading-relaxed max-w-xl">
                                {vehicle.summary}
                              </p>
                              <button
                                type="button"
                                onClick={() => scrollToForm('vehicule')}
                                className="group mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6d4a3] hover:text-white cursor-pointer"
                              >
                                <span>Commander un utilitaire ou camion</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                              </button>
                            </div>
                          </SpotlightCard>
                        </m.div>
                      );
                    }

                    return (
                      <m.div
                        key={vehicle.id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="flex"
                      >
                        <SpotlightCard
                          as="article"
                          className="w-full rounded-2xl bg-[#050d1a] border border-white/10 overflow-hidden flex flex-col"
                        >
                          {hasImage && vehicle.imageSrc ? (
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxItem({
                                  src: vehicle.imageSrc!,
                                  caption: `${vehicle.title} — ${vehicle.plate}`,
                                  alt: vehicle.imageAlt,
                                })
                              }
                              className="block w-full aspect-[4/3] overflow-hidden bg-[#071426] cursor-pointer group"
                              aria-label={`Agrandir la photo de ${vehicle.title}`}
                            >
                              <img
                                src={vehicle.imageSrc}
                                alt={vehicle.imageAlt}
                                width={800}
                                height={600}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedImages((prev) => ({ ...prev, [vehicle.id]: true }))
                                }
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </button>
                          ) : (
                            <div className="w-full aspect-[4/3] overflow-hidden">
                              <JimnyBlueprintGraphic />
                            </div>
                          )}

                          <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                              <p className="font-mono text-[11px] text-[#e6d4a3] tracking-wider">
                                {vehicle.plate} · {vehicle.originNote}
                              </p>
                              <h3 className="font-display-wide text-lg font-bold text-white mt-1.5">
                                {vehicle.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-[#b0bccb] mt-2 leading-relaxed">
                                {vehicle.summary}
                              </p>
                            </div>
                          </div>
                        </SpotlightCard>
                      </m.div>
                    );
                  })}
                </AnimatePresence>
              </m.div>
            </div>
          </section>

          {/* ===================================================================
              5. SERVICE 02 — CORRIDOR LOGISTIQUE 3D (LAZY-LOADED THREE.JS)
              =================================================================== */}
          <section
            id="transport"
            ref={transportSectionRef}
            className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
          >
            <div className="max-w-7xl mx-auto">
              <div data-reveal-head className="grid lg:grid-cols-12 gap-6 items-end mb-10">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                    02. Acheminement 3D · Corridor Est-Africain
                  </p>
                  <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2 leading-tight">
                    Dar es Salaam → Lubumbashi, Likasi &amp; Kolwezi
                  </h2>
                  <div
                    data-reveal-line
                    className="mt-4 h-[2px] w-28 bg-gradient-to-r from-[#c9a34a] to-transparent"
                  />
                </div>
                <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
                  <p className="text-sm sm:text-base text-[#b0bccb] leading-relaxed">
                    Explorez l&apos;itinéraire de transit maritime et routier depuis la Tanzanie via la douane de Mokambo jusqu&apos;à votre ville de livraison.
                  </p>
                  <MagneticButton
                    type="button"
                    onClick={() => scrollToForm('transport')}
                    className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all cursor-pointer"
                  >
                    <span>Demander ce trajet</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </MagneticButton>
                </div>
              </div>

              <div className="rounded-2xl bg-[#071426] border border-white/10 p-4 sm:p-6">
                {shouldMount3D ? (
                  <Suspense
                    fallback={
                      <div className="w-full h-[350px] sm:h-[450px] rounded-xl bg-[#040a14] border border-white/10 flex items-center justify-center text-sm text-[#b0bccb]">
                        Chargement de la scène 3D du corridor…
                      </div>
                    }
                  >
                    <Corridor3D
                      activeStep={activeCorridorStep}
                      jumpRequest={corridorJump}
                      onStepChange={setActiveCorridorStep}
                    />
                  </Suspense>
                ) : (
                  <div className="w-full h-[350px] sm:h-[450px] rounded-xl bg-[#040a14] border border-white/10 flex items-center justify-center text-sm text-[#b0bccb]">
                    Initialisation du corridor 3D…
                  </div>
                )}

                <div
                  data-reveal-grid
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5"
                >
                  {CORRIDOR_STEPS.map((step) => {
                    const active = activeCorridorStep === step.index;
                    return (
                      <div key={step.index} data-reveal-card className="flex">
                        <button
                          type="button"
                          onClick={() => handleCorridorStepClick(step.index)}
                          className={`relative w-full text-left p-4 rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                            active
                              ? 'border-[#c9a34a] bg-[#0b2345] shadow-[0_12px_28px_-14px_rgba(201,163,74,0.45)]'
                              : 'border-white/10 bg-[#050d1a] hover:border-[#c9a34a]/45'
                          }`}
                        >
                          <div className="font-mono text-[11px] text-[#e6d4a3]">{step.tag}</div>
                          <div className="font-display-wide font-bold text-sm text-white mt-1">
                            {step.title}
                          </div>
                          <p className="text-xs text-[#b0bccb] mt-1.5 leading-relaxed">
                            {step.description}
                          </p>
                          {active && (
                            <m.div
                              layoutId="corridor-step-bar"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                              className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#c9a34a] via-[#f4e4b5] to-[#2e7df6]"
                            />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ===================================================================
              6. SERVICE 03 & 04 — PIÈCES DE RECHANGE & LOCATION
              =================================================================== */}
          <section
            id="pieces"
            className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#071426]/60 border-t border-white/10"
          >
            <div className="max-w-7xl mx-auto">
              <div data-reveal-head className="max-w-2xl mb-12">
                <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                  03. Pièces détachées toutes marques
                </p>
                <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2">
                  Commande rapide par catégorie
                </h2>
                <div
                  data-reveal-line
                  className="mt-4 h-[2px] w-28 bg-gradient-to-r from-[#c9a34a] to-transparent"
                />
              </div>

              <div
                data-reveal-grid
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              >
                {PART_CATEGORIES.map((part) => {
                  const partImgKey = `part-${part.num}`;
                  const hasPartPhoto = Boolean(part.imageSrc) && !failedImages[partImgKey];
                  return (
                    <div key={part.num} data-reveal-card className="flex">
                      <SpotlightCard
                        as="button"
                        type="button"
                        onClick={() => handleSelectPart(part.name)}
                        className="group w-full text-left rounded-2xl bg-[#050d1a] border border-white/10 hover:border-[#c9a34a]/60 overflow-hidden flex flex-col cursor-pointer"
                      >
                        <div
                          data-clip-media
                          className="w-full aspect-[4/3] bg-[#071426] overflow-hidden border-b border-white/10"
                        >
                          {hasPartPhoto && part.imageSrc ? (
                            <img
                              src={part.imageSrc}
                              alt={`Pièces détachées ${part.name} — ${part.examples}`}
                              width={640}
                              height={480}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [partImgKey]: true }))
                              }
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <PartCategoryVisual visualKey={part.visualKey || 'electric'} />
                          )}
                        </div>
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="font-mono text-[11px] text-[#c9a34a] tabular-nums mb-1">
                              {part.num} · Origine &amp; OEM
                            </div>
                            <div className="font-display-wide font-bold text-lg text-white group-hover:text-[#e6d4a3] transition-colors">
                              {part.name}
                            </div>
                            <p className="text-xs text-[#b0bccb] mt-1.5 leading-relaxed">
                              {part.examples}
                            </p>
                          </div>
                          <span className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#e6d4a3]">
                            <span>Demander cette pièce</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </SpotlightCard>
                    </div>
                  );
                })}

                <div data-reveal-card className="flex">
                  <SpotlightCard
                    as="button"
                    type="button"
                    onClick={() => scrollToForm('pieces')}
                    className="group w-full text-left rounded-2xl bg-gradient-to-br from-[#0d274d] via-[#0b2345] to-[#07162e] border border-[#c9a34a]/45 hover:border-[#e6d4a3] p-6 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="font-mono text-xs text-[#e6d4a3] tracking-wider mb-3">
                        IDENTIFICATION EXACTE
                      </div>
                      <div className="font-display-wide font-bold text-xl text-white leading-snug">
                        Vous avez le numéro de châssis (VIN) ?
                      </div>
                      <p className="text-xs sm:text-sm text-[#cbd5e1] mt-3 leading-relaxed">
                        Transmettez votre numéro VIN ou la photo de la pièce : nous vérifions la référence exacte constructeur avant tout devis.
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6d4a3]">
                      <span>Envoyer la référence</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </SpotlightCard>
                </div>
              </div>
            </div>
          </section>

          <section
            id="location"
            className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10"
          >
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
              <div data-reveal-head className="lg:col-span-5">
                <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                  04. Location de véhicules
                </p>
                <h2 className="font-display-wide font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-2 leading-tight">
                  Mobilité sur mesure dans le Haut-Katanga
                </h2>
                <div
                  data-reveal-line
                  className="mt-4 h-[2px] w-24 bg-gradient-to-r from-[#c9a34a] to-transparent"
                />
                <p className="text-sm sm:text-base text-[#b0bccb] mt-4 leading-relaxed">
                  Berlines de direction, SUV, MPV et 4x4 disponibles sur demande pour vos missions professionnelles et déplacements privés entre{' '}
                  <strong className="text-white">Likasi, Lubumbashi et Kolwezi</strong>.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton
                    type="button"
                    onClick={() => scrollToForm('location')}
                    className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all cursor-pointer"
                  >
                    <span>Réserver un véhicule</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </MagneticButton>
                  <MagneticButton
                    type="button"
                    strength={0.16}
                    onClick={() => handleOpenDefaultWa('location')}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#e6d4a3]/35 bg-[#0b2345]/50 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#e6d4a3] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Location</span>
                  </MagneticButton>
                </div>
              </div>

              <div data-reveal-grid className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {RENTAL_OPTIONS.map((opt) => (
                  <div key={opt.num} data-reveal-card className="flex">
                    <SpotlightCard className="w-full rounded-2xl bg-[#071426] border border-white/10 p-6">
                      <div className="font-mono text-xs text-[#e6d4a3] tabular-nums">
                        {opt.num} · {opt.label}
                      </div>
                      <h3 className="font-display-wide text-lg font-bold text-white mt-2">
                        {opt.title}
                      </h3>
                      <p className="text-sm text-[#b0bccb] mt-2 leading-relaxed">
                        {opt.description}
                      </p>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===================================================================
              7. ESPACE COMMERCIAL — 4 FORMULAIRES
              =================================================================== */}
          <section
            id="demande"
            className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#071426]/65 border-y border-white/10"
          >
            <div data-reveal-head>
              <CommercialForms
                activeTab={formTab}
                onTabChange={setFormTab}
                prefillBrand={prefillBrand}
                prefillCountry={prefillCountry}
                prefillPart={prefillPart}
                onSubmitPayload={(msg) => setWaMessage(msg)}
              />
            </div>
          </section>

          {/* ===================================================================
              8. AVIS CLIENTS
              =================================================================== */}
          <section id="avis" className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
            <div data-reveal-head>
              <ReviewsSection />
            </div>
          </section>

          {/* ===================================================================
              9. FAQ VISIBLE (ACCORDÉON FLUIDE SYNCHRONISÉ AVEC JSON-LD)
              =================================================================== */}
          <section
            id="faq"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/55 border-t border-white/10"
          >
            <div className="max-w-4xl mx-auto">
              <div data-reveal-head className="mb-10">
                <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                  Questions fréquentes
                </p>
                <h2 className="font-display-wide font-bold text-3xl sm:text-4xl text-white mt-2">
                  Tout savoir sur nos commandes et livraisons
                </h2>
                <div
                  data-reveal-line
                  className="mt-4 h-[2px] w-24 bg-gradient-to-r from-[#c9a34a] to-transparent"
                />
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="font-display-wide text-base sm:text-lg font-semibold text-white group-hover:text-[#e6d4a3] transition-colors">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#e6d4a3] shrink-0 transition-transform duration-300 ease-out ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <m.div
                            key="faq-body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-sm text-[#b0bccb] leading-relaxed pr-8">
                              {item.answer}
                            </p>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ===================================================================
              10. MOYENS DE PAIEMENT SUR FACTURE OFFICIELLE (EMBLÈMES PREMIUM)
              =================================================================== */}
          <section id="paiements" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto rounded-2xl bg-[#071426] border border-[#c9a34a]/30 p-6 sm:p-9">
              <div
                data-reveal-head
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8"
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#e6d4a3] tracking-wider mb-2">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Paiement sur facture officielle après validation de commande</span>
                  </div>
                  <h2 className="font-display-wide font-bold text-2xl sm:text-3xl text-white">
                    Moyens de paiement acceptés &amp; traçabilité garantie
                  </h2>
                  <p className="text-sm text-[#b0bccb] mt-2 max-w-2xl leading-relaxed">
                    Aucun débit bancaire n&apos;est effectué en ligne sur ce site vitrine. Chaque règlement fait l&apos;objet d&apos;une{' '}
                    <strong className="text-white">facture officielle {COMPANY.name}</strong> et d&apos;un reçu vérifiable en USD ou CDF.
                  </p>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#cbd5e1] shrink-0">
                  <ShieldCheck className="w-6 h-6 text-[#c9a34a] shrink-0" />
                  <div>
                    <div className="font-semibold text-white">Transactions tracées</div>
                    <div className="text-xs text-[#b0bccb]">Devis &amp; facturation USD / CDF</div>
                  </div>
                </div>
              </div>

              <div
                data-reveal-grid
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
              >
                {PAYMENT_METHODS.map((pay) => (
                  <div key={pay.id} data-reveal-card className="flex">
                    <SpotlightCard className="w-full rounded-xl bg-[#050d1a] border border-white/10 hover:border-[#c9a34a]/50 p-3.5 flex flex-col items-start justify-between gap-3 min-w-0">
                      <PaymentBadgeIcon id={pay.id} />
                      <div className="min-w-0 w-full">
                        <div className="text-xs font-semibold text-white leading-snug">
                          {pay.label}
                        </div>
                        <div className="text-[11px] text-[#b2c2d6] leading-tight mt-0.5">
                          {pay.sub}
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===================================================================
              11. CONTACT OFFICIEL & DIRECTION GÉNÉRALE
              =================================================================== */}
          <section
            id="contact"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/80 border-t border-white/10"
          >
            <div data-reveal-grid className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-stretch">
              <div data-reveal-card className="lg:col-span-7 flex">
                <SpotlightCard className="w-full rounded-2xl bg-[#050d1a] border border-white/10 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                      Siège social · Likasi · {COMPANY.hours}
                    </p>
                    <h2 className="font-display-wide font-bold text-3xl sm:text-4xl text-white mt-2">
                      {COMPANY.name}
                    </h2>
                    <p className="text-sm text-[#b0bccb] mt-4 leading-relaxed flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#c9a34a] shrink-0 mt-0.5" />
                      <span>{COMPANY.address}</span>
                    </p>

                    <div className="grid sm:grid-cols-2 gap-6 mt-7">
                      <div>
                        <div className="font-mono text-[11px] text-[#e6d4a3] mb-1.5">
                          Téléphones &amp; WhatsApp
                        </div>
                        {COMPANY.phones.map((p) => (
                          <a
                            key={p.raw}
                            href={`tel:${p.tel}`}
                            className="block text-base font-bold text-white hover:text-[#e6d4a3] transition-colors mt-1 tabular-nums"
                          >
                            {p.display}
                          </a>
                        ))}
                      </div>
                      <div>
                        <div className="font-mono text-[11px] text-[#e6d4a3] mb-1.5">
                          Emails officiels
                        </div>
                        {COMPANY.emails.map((email) => (
                          <a
                            key={email}
                            href={`mailto:${email}`}
                            className="block text-sm text-white hover:text-[#e6d4a3] transition-colors mt-1 break-all"
                          >
                            {email}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <MagneticButton
                      type="button"
                      onClick={() => handleOpenDefaultWa('general')}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Écrire sur WhatsApp</span>
                    </MagneticButton>
                    <MagneticButton
                      href={`tel:${COMPANY.phones[0].tel}`}
                      strength={0.16}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#e6d4a3]/35 bg-[#0b2345]/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#e6d4a3] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Appeler maintenant</span>
                    </MagneticButton>
                    <MagneticButton
                      href={`mailto:${COMPANY.emails[0]}`}
                      strength={0.16}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#cbd5e1] hover:text-white transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Envoyer un email</span>
                    </MagneticButton>
                  </div>
                </SpotlightCard>
              </div>

              <div data-reveal-card className="lg:col-span-5 flex">
                <SpotlightCard className="w-full rounded-2xl bg-[#050d1a] border border-[#c9a34a]/30 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">
                      Direction générale
                    </p>
                    <div className="font-display-wide font-bold text-2xl text-white mt-3">
                      {COMPANY.director}
                    </div>
                    <p className="text-xs text-[#e6d4a3] mt-1">
                      Directeur Général · {COMPANY.name}
                    </p>
                    <div
                      data-reveal-line
                      className="h-px bg-gradient-to-r from-[#c9a34a]/65 to-transparent my-6"
                    />
                    <p className="font-display-wide text-xl text-white/95">
                      &laquo; {COMPANY.slogan} &raquo;
                    </p>
                    <p className="text-xs text-[#b0bccb] mt-4 leading-relaxed">
                      Toutes les marques et noms de constructeurs automobiles mentionnés sur ce site appartiennent à leurs propriétaires respectifs.
                    </p>
                  </div>

                  <footer className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#b0bccb]">
                    <span>© {new Date().getFullYear()} {COMPANY.name}</span>
                    <button
                      type="button"
                      onClick={() => setLegalOpen(true)}
                      className="text-[#e6d4a3] hover:text-white underline cursor-pointer"
                    >
                      Mentions légales
                    </button>
                  </footer>
                </SpotlightCard>
              </div>
            </div>
          </section>
        </main>

        {/* Compact Mobile Bottom Action Bar with tactile press feedback */}
        <div className="fixed bottom-3 left-3 right-3 z-30 lg:hidden rounded-2xl bg-[#050d1a]/95 border border-[#c9a34a]/35 p-1.5 grid grid-cols-3 gap-1.5 shadow-2xl">
          <a
            href={`tel:${COMPANY.phones[0].tel}`}
            className="py-2.5 rounded-xl bg-white/5 active:scale-95 transition-transform text-center text-[11px] font-bold text-white"
          >
            APPELER
          </a>
          <button
            type="button"
            onClick={() => handleOpenDefaultWa('general')}
            className="py-2.5 rounded-xl bg-[#1557a6] active:scale-95 transition-transform text-center text-[11px] font-bold text-white cursor-pointer"
          >
            WHATSAPP
          </button>
          <button
            type="button"
            onClick={() => scrollToForm('vehicule')}
            className="py-2.5 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] active:scale-95 transition-transform text-center text-[11px] font-extrabold text-[#050d1a] cursor-pointer"
          >
            DEMANDER
          </button>
        </div>

        {/* Native Accessible Modals */}
        <WhatsAppModal message={waMessage} onClose={() => setWaMessage(null)} />
        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
        <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
