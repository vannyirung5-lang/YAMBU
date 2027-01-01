import React, { useId } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Anchor, Compass, MapPin, Shield } from 'lucide-react';
import { CORRIDOR_STEPS } from '../data/catalog';

interface CorridorRouteMapProps {
  activeStep: number;
  onSelectStep: (idx: number) => void;
}

const STEP_ICONS = [Anchor, Compass, Shield, MapPin];

/**
 * Interactive high-precision vector route map for mobile & fast-load fallback.
 * Explicitly plots Dar es Salaam → Corridor Transit → Douanes Mokambo & Kasenga
 * → Lubumbashi, Likasi & Kolwezi with animated gold route progression.
 */
export function CorridorRouteMap({ activeStep, onSelectStep }: CorridorRouteMapProps) {
  const uid = useId().replace(/:/g, '');
  const glowId = `route-glow-${uid}`;
  const step = CORRIDOR_STEPS[activeStep] ?? CORRIDOR_STEPS[0];
  const ActiveIcon = STEP_ICONS[activeStep] ?? Anchor;

  const stepProgress = activeStep === 0 ? 12 : activeStep === 1 ? 39 : activeStep === 2 ? 66 : 100;

  return (
    <div className="w-full rounded-xl bg-[#040a14] border border-white/10 p-3.5 sm:p-5 overflow-hidden">
      {/* Crisp single-line header (fixes mobile two-line wrapping) */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[11px] text-[#e6d4a3] tracking-wider truncate">
          {step.shortLabel}
        </span>
        <span className="font-mono text-[11px] text-[#9fb0c7] tabular-nums whitespace-nowrap shrink-0">
          0{activeStep + 1} / 04
        </span>
      </div>

      {/* Interactive SVG Corridor Schematic */}
      <div className="relative w-full rounded-xl bg-[#061121] border border-white/10 p-2.5 sm:p-4 overflow-hidden">
        {/* Subtle radial ambient spotlight inspired by automotive showroom telemetry */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_55%_50%,rgba(201,163,74,0.09),transparent_72%)]"
        />
        <svg
          viewBox="0 0 460 194"
          className="relative w-full h-auto block"
          role="img"
          aria-label="Carte du corridor logistique : Port de Dar es Salaam, transit international, douanes de Mokambo et Kasenga, acheminement vers Lubumbashi, Likasi et Kolwezi"
        >
          <defs>
            <linearGradient id={glowId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c9a34a" />
              <stop offset="65%" stopColor="#f3dc9b" />
              <stop offset="100%" stopColor="#c9a34a" />
            </linearGradient>
          </defs>

          {/* Subtle technical coordinate grid */}
          <path
            d="M0 48H460M0 97H460M0 146H460M92 0V194M184 0V194M276 0V194M368 0V194"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
          />

          {/* Subtle Customs zone vertical marker */}
          <line
            x1="252"
            y1="20"
            x2="252"
            y2="176"
            stroke="rgba(201,163,74,0.18)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <text
            x="252"
            y="14"
            textAnchor="middle"
            fill="#c9a34a"
            fontSize="8.5"
            letterSpacing="1.2"
            fontFamily="Space Mono, monospace"
          >
            DOUANES RDC
          </text>

          {/* Secondary Customs Branch: Kasenga (upper border crossing) */}
          <path
            d="M156 96 C 194 74, 218 58, 252 58 C 288 58, 308 82, 336 96"
            fill="none"
            stroke={activeStep >= 2 ? 'rgba(230,212,163,0.72)' : 'rgba(148,163,184,0.32)'}
            strokeWidth={activeStep === 2 ? '2.5' : '1.8'}
            strokeDasharray={activeStep >= 2 ? 'none' : '4 4'}
            strokeLinecap="round"
            style={{ transition: 'stroke 320ms ease, stroke-width 320ms ease' }}
          />

          {/* Primary Corridor Path: Dar → Transit → Mokambo → Lubumbashi → Likasi → Kolwezi */}
          <path
            d="M48 134 C 86 128, 118 98, 156 96 C 196 94, 216 134, 252 134 C 288 134, 308 106, 336 96 C 362 86, 376 74, 392 68 C 408 62, 418 56, 430 50"
            fill="none"
            stroke="rgba(148,163,184,0.34)"
            strokeWidth="3"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />

          {/* Animated Highlighted Gold Progression Path */}
          <path
            d="M48 134 C 86 128, 118 98, 156 96 C 196 94, 216 134, 252 134 C 288 134, 308 106, 336 96 C 362 86, 376 74, 392 68 C 408 62, 418 56, 430 50"
            fill="none"
            stroke={`url(#${glowId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${stepProgress} 100`}
            style={{ transition: 'stroke-dasharray 550ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Step 0: Dar es Salaam */}
          <g onClick={() => onSelectStep(0)} className="cursor-pointer">
            {activeStep === 0 && (
              <circle cx="48" cy="134" r="15" fill="rgba(201,163,74,0.18)" stroke="rgba(230,212,163,0.5)" strokeWidth="1" />
            )}
            <circle
              cx="48"
              cy="134"
              r={activeStep === 0 ? '7' : '5.5'}
              fill={activeStep === 0 ? '#e6d4a3' : '#c9a34a'}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text x="48" y="114" textAnchor="middle" fill={activeStep === 0 ? '#ffffff' : '#cbd5e1'} fontSize="10.5" fontWeight="700" fontFamily="Manrope, system-ui, sans-serif">
              Dar es Salaam
            </text>
            <text x="48" y="154" textAnchor="middle" fill="#9fb0c7" fontSize="9" fontFamily="Space Mono, monospace">
              Port
            </text>
          </g>

          {/* Step 1: Transit Corridor */}
          <g onClick={() => onSelectStep(1)} className="cursor-pointer">
            {activeStep === 1 && (
              <circle cx="156" cy="96" r="15" fill="rgba(201,163,74,0.18)" stroke="rgba(230,212,163,0.5)" strokeWidth="1" />
            )}
            <circle
              cx="156"
              cy="96"
              r={activeStep === 1 ? '7' : '5.5'}
              fill={activeStep === 1 ? '#e6d4a3' : activeStep > 1 ? '#c9a34a' : '#0b2345'}
              stroke={activeStep >= 1 ? '#ffffff' : '#94a3b8'}
              strokeWidth="2"
            />
            <text x="156" y="77" textAnchor="middle" fill={activeStep === 1 ? '#ffffff' : '#cbd5e1'} fontSize="10.5" fontWeight={activeStep === 1 ? '700' : '600'} fontFamily="Manrope, system-ui, sans-serif">
              Corridor
            </text>
            <text x="156" y="116" textAnchor="middle" fill="#9fb0c7" fontSize="9" fontFamily="Space Mono, monospace">
              Transit
            </text>
          </g>

          {/* Step 2: Dual Customs — Kasenga (top) & Mokambo (bottom) */}
          <g onClick={() => onSelectStep(2)} className="cursor-pointer">
            {/* Kasenga Node */}
            {activeStep === 2 && (
              <circle cx="252" cy="58" r="13" fill="rgba(201,163,74,0.18)" stroke="rgba(230,212,163,0.5)" strokeWidth="1" />
            )}
            <circle
              cx="252"
              cy="58"
              r={activeStep === 2 ? '6.5' : '5'}
              fill={activeStep === 2 ? '#e6d4a3' : activeStep > 2 ? '#c9a34a' : '#0b2345'}
              stroke={activeStep >= 2 ? '#ffffff' : '#94a3b8'}
              strokeWidth="2"
            />
            <text x="252" y="42" textAnchor="middle" fill={activeStep === 2 ? '#ffffff' : '#cbd5e1'} fontSize="10" fontWeight={activeStep === 2 ? '700' : '600'} fontFamily="Manrope, system-ui, sans-serif">
              Kasenga
            </text>

            {/* Mokambo Node */}
            {activeStep === 2 && (
              <circle cx="252" cy="134" r="13" fill="rgba(201,163,74,0.18)" stroke="rgba(230,212,163,0.5)" strokeWidth="1" />
            )}
            <circle
              cx="252"
              cy="134"
              r={activeStep === 2 ? '6.5' : '5'}
              fill={activeStep === 2 ? '#e6d4a3' : activeStep > 2 ? '#c9a34a' : '#0b2345'}
              stroke={activeStep >= 2 ? '#ffffff' : '#94a3b8'}
              strokeWidth="2"
            />
            <text x="252" y="154" textAnchor="middle" fill={activeStep === 2 ? '#ffffff' : '#cbd5e1'} fontSize="10" fontWeight={activeStep === 2 ? '700' : '600'} fontFamily="Manrope, system-ui, sans-serif">
              Mokambo
            </text>
            <text x="252" y="168" textAnchor="middle" fill="#9fb0c7" fontSize="8.5" fontFamily="Space Mono, monospace">
              Postes douaniers
            </text>
          </g>

          {/* Step 3: 3 Destination Cities — Lubumbashi, Likasi, Kolwezi */}
          <g onClick={() => onSelectStep(3)} className="cursor-pointer">
            {/* Lubumbashi */}
            {activeStep === 3 && (
              <circle cx="336" cy="96" r="11" fill="rgba(201,163,74,0.16)" stroke="rgba(230,212,163,0.45)" strokeWidth="1" />
            )}
            <circle
              cx="336"
              cy="96"
              r={activeStep === 3 ? '5.5' : '4.5'}
              fill={activeStep === 3 ? '#e6d4a3' : '#0b2345'}
              stroke={activeStep === 3 ? '#ffffff' : '#94a3b8'}
              strokeWidth="1.8"
            />
            <text x="342" y="116" textAnchor="middle" fill={activeStep === 3 ? '#ffffff' : '#cbd5e1'} fontSize="9.5" fontWeight={activeStep === 3 ? '700' : '600'} fontFamily="Manrope, system-ui, sans-serif">
              Lubumbashi
            </text>

            {/* Likasi */}
            {activeStep === 3 && (
              <circle cx="390" cy="69" r="11" fill="rgba(201,163,74,0.16)" stroke="rgba(230,212,163,0.45)" strokeWidth="1" />
            )}
            <circle
              cx="390"
              cy="69"
              r={activeStep === 3 ? '5.5' : '4.5'}
              fill={activeStep === 3 ? '#e6d4a3' : '#0b2345'}
              stroke={activeStep === 3 ? '#ffffff' : '#94a3b8'}
              strokeWidth="1.8"
            />
            <text x="382" y="54" textAnchor="middle" fill={activeStep === 3 ? '#e6d4a3' : '#cbd5e1'} fontSize="9.5" fontWeight={activeStep === 3 ? '700' : '600'} fontFamily="Manrope, system-ui, sans-serif">
              Likasi
            </text>

            {/* Kolwezi */}
            {activeStep === 3 && (
              <circle cx="430" cy="50" r="12" fill="rgba(201,163,74,0.2)" stroke="rgba(230,212,163,0.55)" strokeWidth="1" />
            )}
            <circle
              cx="430"
              cy="50"
              r={activeStep === 3 ? '6' : '4.8'}
              fill={activeStep === 3 ? '#e6d4a3' : '#0b2345'}
              stroke={activeStep === 3 ? '#ffffff' : '#94a3b8'}
              strokeWidth="1.8"
            />
            <text x="424" y="34" textAnchor="middle" fill={activeStep === 3 ? '#ffffff' : '#cbd5e1'} fontSize="9.5" fontWeight={activeStep === 3 ? '700' : '600'} fontFamily="Manrope, system-ui, sans-serif">
              Kolwezi
            </text>
            <text x="394" y="138" textAnchor="middle" fill="#9fb0c7" fontSize="8.5" fontFamily="Space Mono, monospace">
              Acheminement RDC
            </text>
          </g>
        </svg>
      </div>

      {/* Animated step detail readout */}
      <AnimatePresence mode="wait">
        <m.div
          key={step.index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3.5 rounded-lg bg-[#071426] border border-white/10 p-3.5 flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-lg bg-[#0b2345] border border-[#c9a34a]/35 flex items-center justify-center text-[#e6d4a3] shrink-0">
            <ActiveIcon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="font-display-wide text-sm font-bold text-white">{step.title}</div>
            <p className="text-xs text-[#b0bccb] mt-1 leading-relaxed">{step.description}</p>
          </div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
