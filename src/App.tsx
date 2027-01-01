import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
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
  MARKETS,
  PART_CATEGORIES,
  RENTAL_OPTIONS,
  TOTAL_DELIVERY_PHOTOS,
} from './data/catalog';
import {
  BrandIcon,
  PartCategoryVisual,
  PaymentBadgeIcon,
  YambuLogo,
  type PaymentMethodId,
} from './components/BrandMark';
import {
  CommercialForms,
  type FormSubmissionPayload,
  type FormTabKey,
} from './components/CommercialForms';
import { CorridorRouteMap } from './components/CorridorRouteMap';
import { CountryFlagBg } from './components/CountryFlagBg';
import { DeliveriesShowcase } from './components/DeliveriesShowcase';
import { HeroShowroomStage } from './components/HeroShowroomStage';
import { RentalFleetShowcase } from './components/RentalFleetShowcase';
import { ReviewsSection } from './components/ReviewsSection';
import { LegalModal, WhatsAppModal } from './components/Modals';
import {
  ActionButton,
  LuminousBeamDivider,
  PerspectiveTiltFrame,
  Reveal,
  ScrollIndicator,
  ScrollProgressBar,
  StaggerGrid,
  StaggerItem,
} from './components/MotionPrimitives';

const Corridor3D = lazy(() => import('./components/Corridor3D'));

const NAV_ITEMS = [
  { href: '#vehicules', id: 'vehicules', label: 'Marchés' },
  { href: '#realisations', id: 'realisations', label: 'Réalisations' },
  { href: '#transport', id: 'transport', label: 'Corridor' },
  { href: '#location', id: 'location', label: 'Location' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

const DRAWER_LINKS = [
  { href: '#accueil', num: '01', label: 'Accueil' },
  { href: '#marques', num: '02', label: 'Marques automobiles' },
  { href: '#vehicules', num: '03', label: '8 marchés mondiaux' },
  { href: '#realisations', num: '04', label: 'Véhicules commandés' },
  { href: '#transport', num: '05', label: 'Corridor Dar → RDC' },
  { href: '#pieces', num: '06', label: 'Pièces détachées' },
  { href: '#location', num: '07', label: 'Location de véhicules' },
  { href: '#faq', num: '08', label: 'Questions fréquentes' },
  { href: '#contact', num: '09', label: 'Contact & Siège' },
];

const PAYMENT_METHODS: Array<{ id: PaymentMethodId; label: string; sub: string }> = [
  { id: 'mpesa', label: 'M-Pesa', sub: 'Mobile Money' },
  { id: 'airtel', label: 'Airtel Money', sub: 'Mobile Money' },
  { id: 'orange', label: 'Orange Money', sub: 'Mobile Money' },
  { id: 'virement', label: 'Virement bancaire', sub: 'Banque (USD / CDF)' },
  { id: 'especes', label: 'Espèces', sub: 'Au bureau de Likasi' },
];

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNavId, setActiveNavId] = useState<string>('');
  const [activeCorridorStep, setActiveCorridorStep] = useState(0);
  const [corridorJump, setCorridorJump] = useState<{ stepIdx: number; nonce: number } | null>(null);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [allowDesktop3D, setAllowDesktop3D] = useState(false);

  const [formTab, setFormTab] = useState<FormTabKey>('vehicule');
  const [prefillBrand, setPrefillBrand] = useState('');
  const [prefillModel, setPrefillModel] = useState('');
  const [prefillCountry, setPrefillCountry] = useState('');
  const [prefillPart, setPrefillPart] = useState('');
  const [prefillRentalCategory, setPrefillRentalCategory] = useState('');
  const [prefillRentalNote, setPrefillRentalNote] = useState('');

  const [waPayload, setWaPayload] = useState<FormSubmissionPayload | null>(null);
  const [legalOpen, setLegalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const transportSectionRef = useRef<HTMLElement | null>(null);

  // Use interactive Three.js 3D only on desktop viewports without reduced motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowDesktop3D(mqDesktop.matches && !mqReduced.matches);
    update();
    mqDesktop.addEventListener('change', update);
    mqReduced.addEventListener('change', update);
    return () => {
      mqDesktop.removeEventListener('change', update);
      mqReduced.removeEventListener('change', update);
    };
  }, []);

  // Sticky navbar height compression on scroll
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

  // Active section spy for desktop nav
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

  // Lazy-load Three.js corridor only on desktop when approaching #transport
  useEffect(() => {
    const el = transportSectionRef.current;
    if (!el || !allowDesktop3D || shouldMount3D) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount3D(true);
          obs.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [allowDesktop3D, shouldMount3D]);

  // Close mobile drawer on Escape & lock scroll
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

  const scrollToForm = (tab: FormTabKey) => {
    setFormTab(tab);
    document.getElementById('demande')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectBrand = (brand: string) => {
    setPrefillBrand(brand);
    setPrefillModel('');
    scrollToForm('vehicule');
  };

  const handleOrderSimilarVehicle = (brand: string, model: string) => {
    setPrefillBrand(brand);
    setPrefillModel(model);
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

  const handleRentTruck = (category: string, note: string) => {
    setPrefillRentalCategory(category);
    setPrefillRentalNote(note);
    scrollToForm('location');
  };

  const handleOpenDefaultWa = (type: 'general' | 'location') => {
    const text =
      type === 'location'
        ? "Bonjour YAMBU'S BUSINESS SARL, je souhaite demander un devis de location de véhicule (Likasi / Lubumbashi / Kolwezi)."
        : "Bonjour YAMBU'S BUSINESS SARL, je souhaite obtenir des informations sur vos services automobiles.";
    setWaPayload({ message: text, attachments: [] });
  };

  const handleCorridorStepClick = (idx: number) => {
    setActiveCorridorStep(idx);
    setCorridorJump({ stepIdx: idx, nonce: Date.now() });
  };

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen pb-24 lg:pb-0 overflow-x-clip">
          {/* Accessible Skip-to-Content Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-[#c9a34a] focus:px-4 focus:py-2.5 focus:text-xs focus:font-bold focus:text-[#050d1a] focus:shadow-lg"
          >
            Aller au contenu principal
          </a>

          <ScrollProgressBar />

          {/* =====================================================================
              TOP BAR — 3-ZONE STICKY NAVIGATION
              ===================================================================== */}
          <header
            className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
              scrolled
                ? 'bg-[#050d1a]/95 backdrop-blur-md border-[#c9a34a]/25'
                : 'bg-[#050d1a]/90 backdrop-blur-md border-white/10'
            }`}
          >
            <div
              className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8 transition-[height] duration-300 ${
                scrolled ? 'h-14' : 'h-16'
              }`}
            >
              <a
                href="#accueil"
                className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink group min-h-[44px]"
              >
                <YambuLogo className="h-8 w-8 shrink-0" />
                <span className="font-display-wide font-bold text-[13px] sm:text-base tracking-wide text-white group-hover:text-[#e6d4a3] transition-colors truncate">
                  {COMPANY.shortName}
                </span>
              </a>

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
                          className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-[#c9a34a]"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2.5 shrink-0">
                <ActionButton
                  href="#demande"
                  onClick={() => setFormTab('vehicule')}
                  className="btn-gold-sheen hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors whitespace-nowrap shrink-0"
                >
                  Commander
                </ActionButton>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Ouvrir le menu de navigation"
                  aria-expanded={drawerOpen}
                  aria-controls="mobile-drawer"
                  className="lg:hidden w-11 h-11 rounded-xl border border-white/15 bg-[#0b2345]/80 flex items-center justify-center text-white cursor-pointer"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </header>

          {/* Mobile Navigation Drawer */}
          <AnimatePresence>
            {drawerOpen && (
              <m.div
                key="mobile-drawer-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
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
                  transition={{ type: 'spring', stiffness: 340, damping: 34 }}
                  onClick={(e) => e.stopPropagation()}
                  className="ml-auto h-full w-full max-w-sm bg-[#050d1a] border-l border-[#c9a34a]/25 flex flex-col justify-between p-6 shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e6d4a3]">
                      Navigation
                    </span>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      aria-label="Fermer le menu"
                      className="w-11 h-11 rounded-xl border border-white/15 bg-[#0b2345]/60 flex items-center justify-center text-white cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <nav className="flex flex-col gap-1.5 my-auto">
                    {DRAWER_LINKS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className="font-display-wide text-lg font-bold text-white hover:text-[#e6d4a3] min-h-[44px] flex items-center gap-3 transition-colors"
                      >
                        <span className="font-mono text-xs text-[#c9a34a]">{item.num}</span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </nav>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#b0bccb]">
                    <span>Likasi · Haut-Katanga</span>
                    <a
                      href={`tel:${COMPANY.phones[0].tel}`}
                      className="text-[#e6d4a3] font-semibold min-h-[44px] inline-flex items-center"
                    >
                      {COMPANY.phones[0].display}
                    </a>
                  </div>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>

          <main id="main-content">
            {/* ===================================================================
                1. HERO — MOBILE-SAFE GRID + INTERACTIVE SHOWROOM STAGE + CLEAR CTA
                =================================================================== */}
            <section
              id="accueil"
              className="hero-stage-bg relative py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-x-clip"
            >
              <div className="relative max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e6d4a3] mb-3 break-words">
                      Lubumbashi · Likasi · Kolwezi · Haut-Katanga &amp; Lualaba
                    </p>

                    <h1 className="font-display-wide font-extrabold text-[clamp(1.9rem,4vw,3.45rem)] text-white leading-[1.08] break-words">
                      Importation automobile, livrée{' '}
                      <span className="text-[#e6d4a3]">clé en main</span> en RDC.
                    </h1>

                    <p className="mt-4 text-sm sm:text-base text-[#cbd5e1] max-w-xl leading-relaxed break-words">
                      <strong className="text-white">{COMPANY.name}</strong> commande votre véhicule sur{' '}
                      <strong className="text-white">8 marchés internationaux</strong> (Japon, Chine, Dubaï, Corée du Sud…) et assure son acheminement depuis{' '}
                      <strong className="text-white">Dar es Salaam via les douanes de Mokambo et Kasenga</strong> vers{' '}
                      <strong className="text-white">Lubumbashi, Likasi et Kolwezi</strong>.
                    </p>

                    <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                      <ActionButton
                        type="button"
                        onClick={() => scrollToForm('vehicule')}
                        className="btn-gold-sheen group min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer"
                      >
                        <span>Commander un véhicule</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </ActionButton>
                      <ActionButton
                        href="#realisations"
                        className="min-h-[46px] inline-flex items-center justify-center rounded-xl border border-[#e6d4a3]/35 bg-[#0b2345]/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#e6d4a3] transition-colors"
                      >
                        Voir les {DELIVERED_VEHICLES.length} véhicules
                      </ActionButton>
                    </div>
                  </div>

                  <div className="lg:col-span-6 min-w-0 flex flex-col">
                    <PerspectiveTiltFrame>
                      <HeroShowroomStage onOrderModel={handleOrderSimilarVehicle} />
                    </PerspectiveTiltFrame>
                  </div>
                </div>

                {/* Factual 4-point proof strip */}
                <div className="mt-10 pt-7 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                  <div className="min-w-0">
                    <div className="font-display-wide font-bold text-lg sm:text-xl text-[#e6d4a3] tabular-nums">
                      {DELIVERED_VEHICLES.length} véhicules
                    </div>
                    <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                      {TOTAL_DELIVERY_PHOTOS} photographies réelles multi-angles
                    </p>
                  </div>
                  <div className="min-w-0">
                    <div className="font-display-wide font-bold text-lg sm:text-xl text-white tabular-nums">
                      8 marchés
                    </div>
                    <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                      Japon, Chine, Dubaï, Corée du Sud, UK…
                    </p>
                  </div>
                  <div className="min-w-0">
                    <div className="font-display-wide font-bold text-lg sm:text-xl text-[#e6d4a3]">
                      Mokambo &amp; Kasenga
                    </div>
                    <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                      Douanes &amp; acheminement Lubumbashi, Likasi, Kolwezi
                    </p>
                  </div>
                  <div className="min-w-0">
                    <div className="font-display-wide font-bold text-lg sm:text-xl text-white">
                      Facture officielle
                    </div>
                    <p className="text-xs sm:text-sm text-[#b0bccb] mt-1">
                      Mobile Money, virement bancaire &amp; espèces
                    </p>
                  </div>
                </div>

                <div className="mt-7 hidden sm:flex justify-center">
                  <ScrollIndicator targetId="marques" />
                </div>
              </div>
            </section>

            {/* Pure CSS Markets Ticker */}
            <div
              aria-hidden="true"
              className="py-3.5 border-b border-[#c9a34a]/20 bg-[#071426] overflow-hidden select-none"
            >
              <div className="animate-marquee font-display-wide text-lg sm:text-2xl font-bold uppercase tracking-wider">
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
              className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/45 border-b border-white/10"
            >
              <div className="max-w-7xl mx-auto">
                <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                      Constructeurs internationaux
                    </p>
                    <h2 className="font-display-wide font-bold text-2xl sm:text-4xl text-white mt-2">
                      Marques sourcées sur commande
                    </h2>
                    <div className="mt-3.5 h-[2px] w-20 bg-[#c9a34a]" />
                  </div>
                  <p className="text-sm text-[#b0bccb] max-w-md">
                    Sélectionnez une marque pour pré-remplir votre demande de véhicule ou de pièces détachées.
                  </p>
                </Reveal>

                <StaggerGrid
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
                  staggerDelay={0.03}
                >
                  {BRANDS.map((brand) => (
                    <StaggerItem key={brand}>
                      <button
                        type="button"
                        onClick={() => handleSelectBrand(brand)}
                        className="surface-card group w-full min-h-[104px] rounded-xl bg-[#071426] border border-white/10 hover:border-[#c9a34a]/60 p-4 flex flex-col items-center justify-center gap-3 cursor-pointer"
                      >
                        <div className="h-10 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110">
                          <BrandIcon brand={brand} />
                        </div>
                        <span className="font-display-wide text-xs font-bold tracking-wide text-white group-hover:text-[#e6d4a3] transition-colors">
                          {brand}
                        </span>
                      </button>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            </section>

            {/* ===================================================================
                3. SERVICE 01 — 8 MARCHÉS INTERNATIONAUX (DRAPEAUX EN FOND)
                =================================================================== */}
            <section id="vehicules" className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                      01. Achat &amp; Commande Internationale
                    </p>
                    <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2 leading-tight">
                      Huit marchés mondiaux à votre portée
                    </h2>
                    <div className="mt-4 h-[2px] w-24 bg-[#c9a34a]" />
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm sm:text-base text-[#b0bccb] leading-relaxed">
                      Sélectionnez un pays d&apos;approvisionnement pour initier une recherche adaptée à vos critères et à votre budget.
                    </p>
                  </div>
                </Reveal>

                <StaggerGrid
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
                  staggerDelay={0.045}
                >
                  {MARKETS.map((market) => (
                    <StaggerItem key={market.code} className="flex">
                      <button
                        type="button"
                        onClick={() => handleSelectMarket(market.name)}
                        className="surface-card group relative w-full min-h-[214px] text-left rounded-2xl bg-[#071426] border border-white/12 hover:border-[#c9a34a]/70 p-5 sm:p-6 flex flex-col justify-between cursor-pointer overflow-hidden"
                      >
                        {/* Authentic Full-Bleed Country Flag Background */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 overflow-hidden"
                        >
                          <CountryFlagBg
                            code={market.code}
                            className="w-full h-full object-cover opacity-50 group-hover:opacity-65 scale-[1.02] group-hover:scale-110 transition-all duration-700 ease-out"
                          />
                          {/* Multi-stop cinematic contrast scrim ensuring >= 7:1 text legibility */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#040c19]/92 via-[#061327]/82 to-[#040c19]/35" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#040b17]/95 via-[#040b17]/50 to-transparent" />
                        </div>

                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-3.5">
                            <span className="font-mono text-xs font-bold text-[#f0dfa8] tracking-wider tabular-nums drop-shadow-sm">
                              {market.num} · {market.code}
                            </span>
                            <span
                              className="w-8 h-px bg-[#e6d4a3]/65 transition-all duration-300 group-hover:w-12 group-hover:bg-[#e6d4a3]"
                              aria-hidden="true"
                            />
                          </div>
                          <h3 className="font-display-wide text-xl font-bold text-white group-hover:text-[#f4e4b5] transition-colors drop-shadow-sm">
                            {market.name}
                          </h3>
                          <p className="text-sm text-[#e2eaf4] mt-2 leading-relaxed">
                            {market.description}
                          </p>
                        </div>

                        <div className="relative z-10 mt-5 pt-3 border-t border-white/15 text-xs font-semibold text-[#f0dfa8] inline-flex items-center gap-1.5">
                          <span>Commander depuis ce marché</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </button>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            </section>

            <LuminousBeamDivider />

            {/* ===================================================================
                4. RÉALISATIONS CLIENTS — SHOWROOM MULTI-ANGLES
                =================================================================== */}
            <DeliveriesShowcase onOrderSimilar={handleOrderSimilarVehicle} />

            <LuminousBeamDivider />

            {/* ===================================================================
                5. SERVICE 02 — CORRIDOR LOGISTIQUE (3D DESKTOP / SCHÉMA LÉGER MOBILE)
                =================================================================== */}
            <section
              id="transport"
              ref={transportSectionRef}
              className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8"
            >
              <div className="max-w-7xl mx-auto">
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                      02. Acheminement · Corridor Est-Africain
                    </p>
                    <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2 leading-tight">
                      Dar es Salaam → Lubumbashi, Likasi &amp; Kolwezi
                    </h2>
                    <div className="mt-4 h-[2px] w-24 bg-[#c9a34a]" />
                  </div>
                  <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
                    <p className="text-sm sm:text-base text-[#b0bccb] leading-relaxed">
                      Suivez chaque étape de l&apos;acheminement depuis le port de Dar es Salaam via les postes douaniers de{' '}
                      <strong className="text-white">Mokambo et Kasenga</strong> jusqu&apos;à{' '}
                      <strong className="text-white">Lubumbashi, Likasi et Kolwezi</strong>.
                    </p>
                    <ActionButton
                      type="button"
                      onClick={() => scrollToForm('transport')}
                      className="btn-gold-sheen group min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer"
                    >
                      <span>Demander ce trajet</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </ActionButton>
                  </div>
                </Reveal>

                <div className="rounded-2xl bg-[#071426] border border-white/10 p-4 sm:p-6">
                  {allowDesktop3D ? (
                    shouldMount3D ? (
                      <Suspense
                        fallback={
                          <CorridorRouteMap
                            activeStep={activeCorridorStep}
                            onSelectStep={handleCorridorStepClick}
                          />
                        }
                      >
                        <Corridor3D
                          activeStep={activeCorridorStep}
                          jumpRequest={corridorJump}
                          onStepChange={setActiveCorridorStep}
                        />
                      </Suspense>
                    ) : (
                      <CorridorRouteMap
                        activeStep={activeCorridorStep}
                        onSelectStep={handleCorridorStepClick}
                      />
                    )
                  ) : (
                    <CorridorRouteMap
                      activeStep={activeCorridorStep}
                      onSelectStep={handleCorridorStepClick}
                    />
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5">
                    {CORRIDOR_STEPS.map((step) => {
                      const active = activeCorridorStep === step.index;
                      return (
                        <button
                          key={step.index}
                          type="button"
                          onClick={() => handleCorridorStepClick(step.index)}
                          className={`relative w-full text-left p-4 rounded-xl border transition-colors cursor-pointer overflow-hidden ${
                            active
                              ? 'border-[#c9a34a] bg-[#0b2345]'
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
                              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#c9a34a]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* ===================================================================
                6. SERVICE 03 — PIÈCES DÉTACHÉES (ILLUSTRATIONS SIGNALÉES)
                =================================================================== */}
            <section
              id="pieces"
              className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/60 border-t border-white/10"
            >
              <div className="max-w-7xl mx-auto">
                <Reveal className="max-w-2xl mb-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                    03. Pièces détachées sur commande
                  </p>
                  <h2 className="font-display-wide font-bold text-3xl sm:text-5xl text-white mt-2">
                    Commande par catégorie ou numéro VIN
                  </h2>
                  <div className="mt-4 h-[2px] w-24 bg-[#c9a34a]" />
                  <p className="text-xs sm:text-sm text-[#b0bccb] mt-3">
                    Les visuels ci-dessous illustrent nos catégories de commande ; chaque référence est vérifiée d&apos;après votre numéro de châssis (VIN) ou la photo de la pièce.
                  </p>
                </Reveal>

                <StaggerGrid
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                  staggerDelay={0.045}
                >
                  {PART_CATEGORIES.map((part) => {
                    const partImgKey = `part-${part.num}`;
                    const hasPartPhoto = Boolean(part.imageSrc) && !failedImages[partImgKey];
                    return (
                      <StaggerItem key={part.num} className="flex">
                        <button
                          type="button"
                          onClick={() => handleSelectPart(part.name)}
                          className="surface-card group w-full text-left rounded-2xl bg-[#050d1a] border border-white/10 hover:border-[#c9a34a]/60 overflow-hidden flex flex-col cursor-pointer"
                        >
                          <div className="relative w-full aspect-[4/3] bg-[#040a14] overflow-hidden border-b border-white/10">
                            {hasPartPhoto && part.imageSrc ? (
                              <img
                                src={part.imageSrc}
                                alt={`Pièces détachées ${part.name} — ${part.examples}`}
                                width={800}
                                height={597}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedImages((prev) => ({ ...prev, [partImgKey]: true }))
                                }
                                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                            ) : (
                              <PartCategoryVisual visualKey={part.visualKey || 'electric'} />
                            )}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050d1a]/80 to-transparent"
                            />
                          </div>
                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="font-mono text-[11px] text-[#c9a34a] tabular-nums mb-1">
                                {part.num} · Sur référence VIN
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
                        </button>
                      </StaggerItem>
                    );
                  })}

                  <StaggerItem className="flex">
                    <button
                      type="button"
                      onClick={() => scrollToForm('pieces')}
                      className="surface-card group w-full text-left rounded-2xl bg-[#0b2345] border border-[#c9a34a]/45 hover:border-[#e6d4a3] p-6 flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="font-mono text-xs text-[#e6d4a3] tracking-wider mb-3">
                          IDENTIFICATION PRÉCISE
                        </div>
                        <div className="font-display-wide font-bold text-xl text-white leading-snug">
                          Vous avez le numéro de châssis (VIN) ?
                        </div>
                        <p className="text-xs sm:text-sm text-[#cbd5e1] mt-3 leading-relaxed">
                          Transmettez votre numéro VIN ou la photo de la pièce : nous confirmons la référence compatible avant tout devis.
                        </p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6d4a3]">
                        <span>Envoyer la référence</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </button>
                  </StaggerItem>
                </StaggerGrid>
              </div>
            </section>

            {/* ===================================================================
                7. SERVICE 04 — LOCATION DE VÉHICULES & CAMIONS BENNES
                =================================================================== */}
            <section
              id="location"
              className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10"
            >
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <Reveal className="lg:col-span-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                      04. Location de véhicules &amp; poids lourds
                    </p>
                    <h2 className="font-display-wide font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-2 leading-tight">
                      Camions bennes &amp; mobilité dans le Katanga
                    </h2>
                    <div className="mt-4 h-[2px] w-24 bg-[#c9a34a]" />
                    <p className="text-sm sm:text-base text-[#b0bccb] mt-4 leading-relaxed">
                      <strong className="text-white">Camions bennes 8×4 (SHACMAN F3000 400, SINOTRUK HOWO 371)</strong>, berlines, SUV et 4x4 disponibles sur devis pour vos chantiers et déplacements entre{' '}
                      <strong className="text-white">Likasi, Lubumbashi et Kolwezi</strong>.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <ActionButton
                        type="button"
                        onClick={() => scrollToForm('location')}
                        className="btn-gold-sheen group min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer"
                      >
                        <span>Demander un devis location</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </ActionButton>
                      <ActionButton
                        type="button"
                        onClick={() => handleOpenDefaultWa('location')}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#e6d4a3]/35 bg-[#0b2345]/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#e6d4a3] transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp Location</span>
                      </ActionButton>
                    </div>
                  </Reveal>

                  <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" staggerDelay={0.05}>
                    {RENTAL_OPTIONS.map((opt) => (
                      <StaggerItem key={opt.num}>
                        <div className="surface-card h-full rounded-2xl bg-[#071426] border border-white/10 hover:border-[#c9a34a]/45 p-5 sm:p-6">
                          <div className="font-mono text-xs text-[#e6d4a3] tabular-nums">
                            {opt.num} · {opt.label}
                          </div>
                          <h3 className="font-display-wide text-lg font-bold text-white mt-2">
                            {opt.title}
                          </h3>
                          <p className="text-sm text-[#b0bccb] mt-2 leading-relaxed">
                            {opt.description}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>

                {/* Real Rental Dump Trucks Showcase (SHACMAN F3000 400 + SINOTRUK HOWO 371) */}
                <RentalFleetShowcase onRentTruck={handleRentTruck} />
              </div>
            </section>

            <LuminousBeamDivider />

            {/* ===================================================================
                8. ESPACE COMMERCIAL — 5 FORMULAIRES AVEC PIÈCES JOINTES
                =================================================================== */}
            <section
              id="demande"
              className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8 bg-[#071426]/65 border-y border-white/10"
            >
              <CommercialForms
                activeTab={formTab}
                onTabChange={setFormTab}
                prefillBrand={prefillBrand}
                prefillModel={prefillModel}
                prefillCountry={prefillCountry}
                prefillPart={prefillPart}
                prefillRentalCategory={prefillRentalCategory}
                prefillRentalNote={prefillRentalNote}
                onSubmitPayload={(payload) => setWaPayload(payload)}
              />
            </section>

            {/* ===================================================================
                9. RETOURS CLIENTS HONNÊTES (TRANSMISSION DIRECTE, ZÉRO AVIS FICTIF)
                =================================================================== */}
            <section id="avis" className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
              <ReviewsSection onSubmitFeedback={(payload) => setWaPayload(payload)} />
            </section>

            {/* ===================================================================
                10. FAQ VISIBLE (SYNCHRONISÉE AVEC JSON-LD)
                =================================================================== */}
            <section
              id="faq"
              className="py-16 px-4 sm:px-6 lg:px-8 bg-[#071426]/55 border-t border-white/10"
            >
              <div className="max-w-4xl mx-auto">
                <Reveal className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                    Questions fréquentes
                  </p>
                  <h2 className="font-display-wide font-bold text-3xl sm:text-4xl text-white mt-2">
                    Tout savoir sur nos commandes et livraisons
                  </h2>
                  <div className="mt-4 h-[2px] w-24 bg-[#c9a34a]" />
                </Reveal>

                <div className="divide-y divide-white/10 border-y border-white/10">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={item.question} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer group"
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
                              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
                11. MOYENS DE PAIEMENT SUR FACTURE OFFICIELLE (LISTE ALIGNÉE)
                =================================================================== */}
            <section id="paiements" className="py-14 px-4 sm:px-6 lg:px-8 border-t border-white/10">
              <div className="max-w-7xl mx-auto rounded-2xl bg-[#071426] border border-[#c9a34a]/30 p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-7">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e6d4a3] mb-2">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Règlement sur facture officielle après validation</span>
                    </div>
                    <h2 className="font-display-wide font-bold text-2xl sm:text-3xl text-white">
                      Moyens de paiement acceptés
                    </h2>
                    <p className="text-sm text-[#b0bccb] mt-2 max-w-2xl leading-relaxed">
                      Aucun paiement n&apos;est prélevé en ligne sur ce site vitrine. Chaque règlement fait l&apos;objet d&apos;une{' '}
                      <strong className="text-white">facture officielle {COMPANY.name}</strong> et d&apos;un reçu en USD ou CDF.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#cbd5e1] shrink-0">
                    <ShieldCheck className="w-6 h-6 text-[#c9a34a] shrink-0" />
                    <div>
                      <div className="font-semibold text-white">Facturation officielle</div>
                      <div className="text-xs text-[#b0bccb]">Devis validé · USD / CDF</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {PAYMENT_METHODS.map((pay) => (
                    <div
                      key={pay.id}
                      className="rounded-xl bg-[#050d1a] border border-white/10 p-3.5 flex flex-col items-start justify-between gap-3 min-w-0"
                    >
                      <PaymentBadgeIcon id={pay.id} />
                      <div className="min-w-0 w-full">
                        <div className="text-xs font-semibold text-white leading-snug">
                          {pay.label}
                        </div>
                        <div className="text-[11px] text-[#b2c2d6] leading-tight mt-0.5">
                          {pay.sub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ===================================================================
                12. CONTACT OFFICIEL & DIRECTION GÉNÉRALE
                =================================================================== */}
            <section
              id="contact"
              className="py-16 px-4 sm:px-6 lg:px-8 bg-[#071426]/80 border-t border-white/10"
            >
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 flex">
                  <div className="w-full rounded-2xl bg-[#050d1a] border border-white/10 p-6 sm:p-9 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                        Siège social · {COMPANY.hours}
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
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#e6d4a3] mb-1.5">
                            Téléphones &amp; WhatsApp
                          </div>
                          {COMPANY.phones.map((p) => (
                            <a
                              key={p.raw}
                              href={`tel:${p.tel}`}
                              className="inline-flex items-center min-h-[36px] text-base font-bold text-white hover:text-[#e6d4a3] transition-colors mr-4 tabular-nums"
                            >
                              {p.display}
                            </a>
                          ))}
                        </div>
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#e6d4a3] mb-1.5">
                            Emails officiels
                          </div>
                          {COMPANY.emails.map((email) => (
                            <a
                              key={email}
                              href={`mailto:${email}`}
                              className="block py-1 text-sm text-white hover:text-[#e6d4a3] transition-colors break-all"
                            >
                              {email}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <ActionButton
                        type="button"
                        onClick={() => handleOpenDefaultWa('general')}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Écrire sur WhatsApp</span>
                      </ActionButton>
                      <ActionButton
                        href={`tel:${COMPANY.phones[0].tel}`}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#e6d4a3]/35 bg-[#0b2345]/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#e6d4a3] transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Appeler</span>
                      </ActionButton>
                      <ActionButton
                        href={`mailto:${COMPANY.emails[0]}`}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#cbd5e1] hover:text-white transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Envoyer un email</span>
                      </ActionButton>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex">
                  <div className="w-full rounded-2xl bg-[#050d1a] border border-[#c9a34a]/30 p-6 sm:p-9 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
                        Direction générale
                      </p>
                      <div className="font-display-wide font-bold text-2xl text-white mt-3">
                        {COMPANY.director}
                      </div>
                      <p className="text-xs text-[#e6d4a3] mt-1">
                        Directeur Général · {COMPANY.name}
                      </p>
                      <div className="h-px bg-[#c9a34a]/35 my-6" />
                      <p className="font-display-wide text-xl text-white/95">
                        &laquo; {COMPANY.slogan} &raquo;
                      </p>
                      <p className="text-xs text-[#b0bccb] mt-4 leading-relaxed">
                        Toutes les marques et noms de constructeurs automobiles mentionnés sur ce site appartiennent à leurs propriétaires respectifs. {COMPANY.name} agit en tant qu&apos;importateur indépendant.
                      </p>
                    </div>

                    <footer className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#b0bccb]">
                      <span>© {new Date().getFullYear()} {COMPANY.name}</span>
                      <button
                        type="button"
                        onClick={() => setLegalOpen(true)}
                        className="min-h-[44px] px-1 text-[#e6d4a3] hover:text-white underline cursor-pointer"
                      >
                        Mentions légales
                      </button>
                    </footer>
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* Compact Mobile Bottom Action Dock (strictly <= 15% viewport height, >= 44px targets) */}
          <nav
            aria-label="Actions rapides mobiles"
            className="fixed bottom-2.5 inset-x-3 z-30 lg:hidden rounded-xl bg-[#050d1a]/92 backdrop-blur-md border border-[#c9a34a]/35 p-1 grid grid-cols-3 gap-1 shadow-[0_12px_32px_rgba(0,0,0,0.72)]"
          >
            <a
              href={`tel:${COMPANY.phones[0].tel}`}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/5 active:scale-95 transition-transform text-[11px] font-bold text-white whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#e6d4a3] shrink-0" />
              <span>Appeler</span>
            </a>
            <button
              type="button"
              onClick={() => handleOpenDefaultWa('general')}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1557a6] active:scale-95 transition-transform text-[11px] font-bold text-white cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToForm('vehicule')}
              className="min-h-[44px] inline-flex items-center justify-center gap-1 rounded-lg bg-[#c9a34a] active:scale-95 transition-transform text-[11px] font-extrabold text-[#050d1a] cursor-pointer whitespace-nowrap"
            >
              <span>Devis</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </nav>

          <WhatsAppModal
            message={waPayload?.message ?? null}
            attachments={waPayload?.attachments ?? []}
            onClose={() => setWaPayload(null)}
          />
          <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
