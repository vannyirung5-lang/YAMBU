import React, { useId, useRef } from 'react';
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Crisp 2px champagne-gold scroll progress hairline (GPU scaleX only).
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
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-[#c9a34a] pointer-events-none"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Smooth automotive editorial reveal (compositor transform + opacity only).
 * Stays immediate under prefers-reduced-motion.
 */
export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.56, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

/**
 * Choreographed container for card grids (brands, markets, parts, showroom).
 */
export function StaggerGrid({
  children,
  className = '',
  staggerDelay = 0.045,
}: StaggerGridProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.48, ease: LUXURY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface PerspectiveTiltFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Subtle desktop-only spatial perspective frame reserved for the Hero showcase.
 */
export function PerspectiveTiltFrame({
  children,
  className = '',
}: PerspectiveTiltFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  const smoothRx = useSpring(rx, { stiffness: 180, damping: 24, mass: 0.5 });
  const smoothRy = useSpring(ry, { stiffness: 180, damping: 24, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 4);
    rx.set((0.5 - py) * 3.5);
  };

  const handlePointerLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className="perspective-[1100px] flex-1 flex flex-col min-w-0">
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
        className={`relative flex-1 flex flex-col will-change-transform min-w-0 ${className}`}
      >
        {children}
      </m.div>
    </div>
  );
}

/**
 * Clean SVG gold hairline section divider with unique per-instance gradient ID.
 */
export function LuminousBeamDivider({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const gradId = `yambu-beam-${useId().replace(/:/g, '')}`;

  return (
    <div aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 4"
        preserveAspectRatio="none"
        className="w-full h-[2px] block"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(46,125,246,0)" />
            <stop offset="22%" stopColor="rgba(46,125,246,0.35)" />
            <stop offset="50%" stopColor="rgba(230,212,163,0.72)" />
            <stop offset="78%" stopColor="rgba(201,163,74,0.35)" />
            <stop offset="100%" stopColor="rgba(201,163,74,0)" />
          </linearGradient>
        </defs>
        <m.line
          x1="0"
          y1="2"
          x2="1200"
          y2="2"
          stroke={`url(#${gradId})`}
          strokeWidth="2"
          initial={prefersReduced ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        />
      </svg>
    </div>
  );
}

interface ActionButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

/**
 * Clean, grounded button/link with crisp tactile press feedback.
 */
export function ActionButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  ariaLabel,
}: ActionButtonProps) {
  const prefersReduced = useReducedMotion();

  if (href) {
    return (
      <m.a
        href={href}
        onClick={onClick}
        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </m.a>
    );
  }

  return (
    <m.button
      type={type}
      onClick={onClick}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </m.button>
  );
}

/**
 * Minimal animated vertical scroll cue for desktop Hero bottom edge.
 */
export function ScrollIndicator({ targetId = 'marques' }: { targetId?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <a
      href={`#${targetId}`}
      aria-label="Découvrir nos services et marques automobiles"
      className="group inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.16em] uppercase text-[#b0bccb] hover:text-[#e6d4a3] transition-colors"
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
