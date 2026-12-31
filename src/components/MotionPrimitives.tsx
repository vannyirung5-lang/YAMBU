import React, { useRef } from 'react';
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

/**
 * Ultra-crisp 2px champagne-gold scroll progress hairline (GPU scaleX only).
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#2e7df6] via-[#c9a34a] to-[#f4e4b5] pointer-events-none"
    />
  );
}

interface PerspectiveTiltFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Spatial 3D perspective depth frame (adapted from WEBLOVED reference).
 * Applies subtle desktop-only mouse tilt (±3.5deg) + moving champagne specular reflection.
 * Automatically stays completely flat on touch screens and reduced-motion setups.
 */
export function PerspectiveTiltFrame({
  children,
  className = '',
}: PerspectiveTiltFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(35);

  const smoothRx = useSpring(rx, { stiffness: 180, damping: 24, mass: 0.5 });
  const smoothRy = useSpring(ry, { stiffness: 180, damping: 24, mass: 0.5 });
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(230,212,163,0.16), transparent 65%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 6.5);
    rx.set((0.5 - py) * 5.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rx.set(0);
    ry.set(0);
    glareX.set(50);
    glareY.set(35);
  };

  return (
    <div className="perspective-[1100px] flex-1 flex flex-col">
      <m.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX: smoothRx,
                rotateY: smoothRy,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative flex-1 flex flex-col will-change-transform ${className}`}
      >
        {children}
        {!prefersReduced && (
          <m.div
            aria-hidden="true"
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 z-10"
          />
        )}
      </m.div>
    </div>
  );
}

/**
 * Luminous SVG gold hairline beam that draws smoothly into view on scroll
 * (adapted from SANS LIMITES luminous stroke-draw pattern).
 */
export function LuminousBeamDivider({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <div aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 4"
        preserveAspectRatio="none"
        className="w-full h-[2px] block"
      >
        <defs>
          <linearGradient id="yambu-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(46,125,246,0)" />
            <stop offset="22%" stopColor="rgba(46,125,246,0.45)" />
            <stop offset="50%" stopColor="rgba(230,212,163,0.75)" />
            <stop offset="78%" stopColor="rgba(201,163,74,0.4)" />
            <stop offset="100%" stopColor="rgba(201,163,74,0)" />
          </linearGradient>
        </defs>
        <m.line
          x1="0"
          y1="2"
          x2="1200"
          y2="2"
          stroke="url(#yambu-beam-grad)"
          strokeWidth="2"
          initial={prefersReduced ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
}

/**
 * Desktop-only magnetic button/link with spring pull + tactile press feedback.
 * Automatically stays calm on touch devices and when prefers-reduced-motion is set.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  strength = 0.22,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, dx * strength)));
    y.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedMotionProps = {
    style: prefersReduced ? undefined : { x: springX, y: springY },
    whileTap: prefersReduced ? undefined : { scale: 0.97 },
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    className: `btn-sheen ${className}`,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <m.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        {...sharedMotionProps}
      >
        {children}
      </m.a>
    );
  }

  return (
    <m.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      {...sharedMotionProps}
    >
      {children}
    </m.button>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'button';
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

/**
 * Interactive card with zero-rerender pointer-following champagne spotlight glow
 * (fine mouse pointers only; pure static surface on touch devices).
 */
export function SpotlightCard({
  children,
  className = '',
  as = 'div',
  onClick,
  type = 'button',
  ariaLabel,
}: SpotlightCardProps) {
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  if (as === 'button') {
    return (
      <button
        type={type}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        aria-label={ariaLabel}
        className={`spotlight-card ${className}`}
      >
        {children}
      </button>
    );
  }

  if (as === 'article') {
    return (
      <article onPointerMove={handlePointerMove} className={`spotlight-card ${className}`}>
        {children}
      </article>
    );
  }

  return (
    <div onPointerMove={handlePointerMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
}

/**
 * Minimal animated vertical scroll cue for the Hero bottom edge.
 */
export function ScrollIndicator({ targetId = 'marques' }: { targetId?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <a
      href={`#${targetId}`}
      aria-label="Découvrir nos services et marques automobiles"
      className="group inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.18em] uppercase text-[#b0bccb] hover:text-[#e6d4a3] transition-colors"
    >
      <span className="relative w-5 h-8 rounded-full border border-[#e6d4a3]/40 flex justify-center pt-1.5 overflow-hidden">
        <m.span
          aria-hidden="true"
          className="w-1 h-2 rounded-full bg-[#e6d4a3]"
          animate={
            prefersReduced
              ? undefined
              : { y: [0, 11, 0], opacity: [0.95, 0.25, 0.95] }
          }
          transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
      <span>Explorer</span>
    </a>
  );
}
