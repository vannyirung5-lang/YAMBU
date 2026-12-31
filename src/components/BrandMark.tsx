import React from 'react';

export function YambuLogo({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 116 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ybGold" x1="18" y1="36" x2="98" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e6d4a3" />
          <stop offset="50%" stopColor="#c9a34a" />
          <stop offset="100%" stopColor="#8a661f" />
        </linearGradient>
        <linearGradient id="ybCar" x1="14" y1="10" x2="104" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b8ae8" />
          <stop offset="48%" stopColor="#1557a6" />
          <stop offset="100%" stopColor="#071b36" />
        </linearGradient>
      </defs>
      <circle cx="58" cy="60" r="31" stroke="url(#ybGold)" strokeWidth="2.5" />
      <ellipse cx="58" cy="60" rx="15" ry="31" stroke="url(#ybGold)" strokeWidth="1.2" opacity="0.8" />
      <ellipse cx="58" cy="60" rx="31" ry="11" stroke="url(#ybGold)" strokeWidth="1.2" opacity="0.7" />
      <path
        d="M16 37C16 31 21 25 32 23L46 14C54 9 72 9 84 14L96 22C102 24 105 29 104 36L101 41C98 43 93 44 88 44H24C19 44 16 41 16 37Z"
        fill="url(#ybCar)"
        stroke="#9cc8ff"
        strokeWidth="1.2"
      />
      <path d="M40 22L51 15C59 12 72 12 81 16L88 22H40Z" fill="#8cc2ff" opacity="0.65" />
      <circle cx="65" cy="41" r="8" fill="#050d1a" stroke="#e6d4a3" strokeWidth="1.8" />
      <circle cx="95" cy="37" r="6" fill="#050d1a" stroke="#e6d4a3" strokeWidth="1.5" />
    </svg>
  );
}

export function BrandIcon({ brand }: { brand: string }) {
  switch (brand) {
    case 'Toyota':
      return (
        <svg className="w-12 h-9 text-[#e6d4a3]" viewBox="0 0 64 42" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <ellipse cx="32" cy="21" rx="26" ry="16" />
          <ellipse cx="32" cy="21" rx="7" ry="15" />
          <ellipse cx="32" cy="14" rx="18" ry="6" />
        </svg>
      );
    case 'Mercedes-Benz':
      return (
        <svg className="w-10 h-10 text-[#e6d4a3]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <circle cx="24" cy="24" r="19" />
          <path d="M24 5V24M24 24L8 34M24 24L40 34" strokeLinecap="round" />
        </svg>
      );
    case 'BMW':
      return (
        <svg className="w-10 h-10 text-[#e6d4a3]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="24" cy="24" r="19" />
          <circle cx="24" cy="24" r="12" />
          <path d="M24 12V36M12 24H36" />
          <path d="M24 12A12 12 0 0 1 36 24H24V12Z" fill="#2e7df6" fillOpacity="0.6" stroke="none" />
          <path d="M24 36A12 12 0 0 1 12 24H24V36Z" fill="#2e7df6" fillOpacity="0.6" stroke="none" />
        </svg>
      );
    case 'Volkswagen':
      return (
        <svg className="w-10 h-10 text-[#e6d4a3]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <circle cx="24" cy="24" r="19" />
          <path d="M13 13L21 31L24 24L27 31L35 13M17 12L24 27L31 12" strokeLinejoin="round" />
        </svg>
      );
    case 'Nissan':
      return (
        <svg className="w-12 h-9 text-[#e6d4a3]" viewBox="0 0 56 44" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M13 14A16 16 0 0 1 43 14M43 30A16 16 0 0 1 13 30" strokeLinecap="round" />
          <rect x="6" y="17" width="44" height="10" rx="2" fill="rgba(5,13,26,0.75)" />
          <text x="28" y="24.5" textAnchor="middle" fill="#e6d4a3" stroke="none" fontSize="7.5" fontWeight="800" letterSpacing="1.1">
            NISSAN
          </text>
        </svg>
      );
    case 'Audi':
      return (
        <svg className="w-14 h-9 text-[#e6d4a3]" viewBox="0 0 76 30" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <circle cx="15" cy="15" r="10" />
          <circle cx="30" cy="15" r="10" />
          <circle cx="45" cy="15" r="10" />
          <circle cx="60" cy="15" r="10" />
        </svg>
      );
    case 'Mitsubishi':
      return (
        <svg className="w-10 h-10 text-[#e6d4a3]" viewBox="0 0 48 44" fill="currentColor" aria-hidden="true">
          <polygon points="24,4 29,15 24,24 19,15" />
          <polygon points="24,24 13,24 7,35 18,35" />
          <polygon points="24,24 35,24 41,35 30,35" />
        </svg>
      );
    case 'Suzuki':
      return (
        <svg className="w-10 h-10 text-[#e6d4a3]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
          <path d="M33 12L17 18L31 28L15 36" />
          <path d="M29 9L13 15L27 25L11 33" opacity="0.55" />
        </svg>
      );
    case 'Hyundai':
      return (
        <svg className="w-12 h-9 text-[#e6d4a3]" viewBox="0 0 60 36" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <ellipse cx="30" cy="18" rx="25" ry="14" />
          <path d="M22 25L27 11M33 25L38 11M24 18C28 16 32 20 36 18" strokeLinecap="round" />
        </svg>
      );
    case 'Kia':
      return (
        <svg className="w-12 h-9 text-[#e6d4a3]" viewBox="0 0 64 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 24V8M10 18L22 8M15 14L24 24M32 8V24M41 24L49 8L55 24" />
        </svg>
      );
    case 'Land Rover':
      return (
        <svg className="w-12 h-9 text-[#e6d4a3]" viewBox="0 0 64 36" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <ellipse cx="32" cy="18" rx="28" ry="14" />
          <text x="32" y="16" textAnchor="middle" fill="#e6d4a3" stroke="none" fontSize="6.5" fontWeight="800">
            LAND
          </text>
          <text x="32" y="24" textAnchor="middle" fill="#ffffff" stroke="none" fontSize="6.5" fontWeight="800">
            ROVER
          </text>
        </svg>
      );
    default:
      return (
        <svg className="w-12 h-9 text-[#e6d4a3]" viewBox="0 0 64 36" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <ellipse cx="32" cy="18" rx="28" ry="14" />
          <text x="32" y="22" textAnchor="middle" fill="#e6d4a3" stroke="none" fontFamily="Georgia, serif" fontStyle="italic" fontSize="13" fontWeight="700">
            Ford
          </text>
        </svg>
      );
  }
}

export function JimnyBlueprintGraphic() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0b2345] via-[#071426] to-[#050d1a]">
      <svg
        className="w-44 h-24 text-[#e6d4a3]"
        viewBox="0 0 220 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <line x1="16" y1="78" x2="204" y2="78" stroke="rgba(230,212,163,0.28)" strokeWidth="1" strokeDasharray="4 4" />
        <path
          d="M36 64V38L58 35L70 18H154L168 38L182 40V64H36Z"
          fill="rgba(21,87,166,0.24)"
          strokeLinejoin="round"
        />
        <rect x="76" y="24" width="32" height="14" rx="2" stroke="#9cc8ff" strokeWidth="1.2" />
        <rect x="114" y="24" width="34" height="14" rx="2" stroke="#9cc8ff" strokeWidth="1.2" />
        <rect x="26" y="42" width="10" height="16" rx="2" fill="#050d1a" stroke="#c9a34a" strokeWidth="1.5" />
        <circle cx="68" cy="66" r="14" fill="#050d1a" stroke="#e6d4a3" strokeWidth="2.2" />
        <circle cx="68" cy="66" r="6" stroke="#c9a34a" strokeWidth="1.5" />
        <circle cx="154" cy="66" r="14" fill="#050d1a" stroke="#e6d4a3" strokeWidth="2.2" />
        <circle cx="154" cy="66" r="6" stroke="#c9a34a" strokeWidth="1.5" />
      </svg>
      <div className="mt-3 font-mono text-[11px] tracking-[0.14em] text-[#e6d4a3] uppercase">
        4x4 Tout-Terrain · Châssis Court
      </div>
    </div>
  );
}

export function PartCategoryVisual({ visualKey }: { visualKey: 'electric' | 'accessories' }) {
  if (visualKey === 'electric') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0e203d] via-[#071426] to-[#040914] overflow-hidden">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(201, 163, 74, 0.24) 0%, rgba(21, 87, 166, 0.12) 45%, transparent 72%)',
          }}
        />
        <svg
          className="relative w-32 h-24 sm:w-36 sm:h-28 drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
          viewBox="0 0 180 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="altMetal" x1="25" y1="20" x2="155" y2="105" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d8e3f0" />
              <stop offset="50%" stopColor="#7b8ea8" />
              <stop offset="100%" stopColor="#354459" />
            </linearGradient>
            <linearGradient id="copperCoil" x1="55" y1="30" x2="125" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f2d68d" />
              <stop offset="55%" stopColor="#c98838" />
              <stop offset="100%" stopColor="#7d4a16" />
            </linearGradient>
          </defs>
          {/* ECU circuit traces */}
          <path d="M16 42H40L48 50M16 76H36L46 66M164 40H142L134 48M164 78H140L132 70" stroke="#2e7df6" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="16" cy="42" r="2.5" fill="#5da0ff" />
          <circle cx="16" cy="76" r="2.5" fill="#5da0ff" />
          <circle cx="164" cy="40" r="2.5" fill="#e6d4a3" />
          <circle cx="164" cy="78" r="2.5" fill="#e6d4a3" />
          {/* Alternator outer housing */}
          <circle cx="90" cy="60" r="39" fill="#0b172a" stroke="url(#altMetal)" strokeWidth="4.5" />
          <circle cx="90" cy="60" r="29" fill="#101f36" stroke="url(#copperCoil)" strokeWidth="4" strokeDasharray="6 4" />
          {/* Stator vents */}
          <circle cx="90" cy="60" r="19" fill="#1a2c47" stroke="#9ab0cc" strokeWidth="2" />
          {/* Pulley center */}
          <circle cx="90" cy="60" r="10" fill="url(#altMetal)" />
          <circle cx="90" cy="60" r="4.5" fill="#071426" stroke="#e6d4a3" strokeWidth="1.5" />
          {/* Mounting ears */}
          <rect x="42" y="25" width="12" height="8" rx="3" fill="url(#altMetal)" transform="rotate(-35 42 25)" />
          <rect x="128" y="84" width="12" height="8" rx="3" fill="url(#altMetal)" transform="rotate(-35 128 84)" />
          {/* Crisp high-voltage spark badge */}
          <path d="M93 38L84 61H91L87 82L98 57H91L93 38Z" fill="#f5de9d" stroke="#050d1a" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0e203d] via-[#071426] to-[#040914] overflow-hidden">
      <div
        className="absolute inset-0 opacity-65"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(46, 125, 246, 0.24) 0%, rgba(201, 163, 74, 0.14) 45%, transparent 74%)',
        }}
      />
      <svg
        className="relative w-36 h-24 sm:w-40 sm:h-28 drop-shadow-[0_10px_18px_rgba(0,0,0,0.68)]"
        viewBox="0 0 180 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lensShell" x1="20" y1="24" x2="160" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#263854" />
            <stop offset="55%" stopColor="#0f1c30" />
            <stop offset="100%" stopColor="#060d18" />
          </linearGradient>
          <linearGradient id="ledGold" x1="30" y1="30" x2="155" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff3cf" />
            <stop offset="50%" stopColor="#e6c875" />
            <stop offset="100%" stopColor="#b58931" />
          </linearGradient>
          <radialGradient id="projectorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#9cc8ff" />
            <stop offset="100%" stopColor="#1557a6" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Sculpted LED Matrix Headlight Housing */}
        <path
          d="M22 68C26 42 48 28 84 26L144 30C156 32 162 42 158 58C154 76 136 90 104 92H44C28 92 20 82 22 68Z"
          fill="url(#lensShell)"
          stroke="#7f96b3"
          strokeWidth="2.4"
        />
        {/* Inner dark reflector bezel */}
        <path
          d="M32 67C35 47 54 36 84 34L138 38C146 39 150 46 147 58C144 71 129 82 102 83H48C37 83 30 76 32 67Z"
          fill="#071120"
          stroke="#273e61"
          strokeWidth="1.4"
        />
        {/* Dual Bi-LED Projector Lenses */}
        <circle cx="72" cy="58" r="16" fill="#0d1b30" stroke="url(#ledGold)" strokeWidth="2.6" />
        <circle cx="72" cy="58" r="10" fill="url(#projectorGlow)" />
        <circle cx="118" cy="57" r="14" fill="#0d1b30" stroke="#9cc8ff" strokeWidth="2.4" />
        <circle cx="118" cy="57" r="8.5" fill="url(#projectorGlow)" />
        {/* Signature Sweeping Daytime Running Light (DRL) */}
        <path
          d="M35 72C52 80 78 82 110 80C128 79 142 71 148 56"
          stroke="url(#ledGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M44 44L140 42"
          stroke="#9cc8ff"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function PaymentBadgeIcon({
  id,
}: {
  id: 'visa' | 'mc' | 'swift' | 'mpesa' | 'airtel' | 'orange';
}) {
  switch (id) {
    case 'visa':
      return (
        <span className="w-12 h-8 rounded-lg bg-gradient-to-br from-[#1434cb] via-[#10257e] to-[#0a164c] border border-[#5f83ff]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] inline-flex items-center justify-center shrink-0">
          <svg className="w-9 h-4" viewBox="0 0 64 22" fill="none" aria-hidden="true">
            {/* Signature golden wing accent */}
            <path d="M5 4H12.5L9.5 8.5L5 4Z" fill="#f7b600" />
            <text
              x="34"
              y="16.5"
              textAnchor="middle"
              fill="#ffffff"
              fontFamily="Archivo, system-ui, sans-serif"
              fontStyle="italic"
              fontWeight="900"
              fontSize="14.5"
              letterSpacing="0.8"
            >
              VISA
            </text>
          </svg>
        </span>
      );
    case 'mc':
      return (
        <span className="w-12 h-8 rounded-lg bg-gradient-to-br from-[#1a1f2e] to-[#0a0f1c] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] inline-flex items-center justify-center shrink-0">
          <svg className="w-9 h-6" viewBox="0 0 44 28" fill="none" aria-hidden="true">
            <circle cx="16.5" cy="14" r="9.5" fill="#eb001b" />
            <circle cx="27.5" cy="14" r="9.5" fill="#f79e1b" />
            {/* Interlocking flame-orange overlap */}
            <path
              d="M22 6.53C24.44 8.27 26 11.0 26 14C26 17.0 24.44 19.73 22 21.47C19.56 19.73 18 17.0 18 14C18 11.0 19.56 8.27 22 6.53Z"
              fill="#ff5f00"
            />
          </svg>
        </span>
      );
    case 'swift':
      return (
        <span className="w-12 h-8 rounded-lg bg-gradient-to-br from-[#232f47] via-[#152035] to-[#0c1424] border border-[#e6d4a3]/45 shadow-[inset_0_1px_0_rgba(230,212,163,0.22)] inline-flex items-center justify-center shrink-0">
          <svg className="w-7 h-5" viewBox="0 0 36 24" fill="none" aria-hidden="true">
            <circle cx="18" cy="12" r="9" stroke="#e6d4a3" strokeWidth="1.5" />
            <ellipse cx="18" cy="12" rx="4.2" ry="9" stroke="#c9a34a" strokeWidth="1.2" />
            <path d="M9.5 12H26.5" stroke="#e6d4a3" strokeWidth="1.2" />
            <path
              d="M4 7.5H10M8 5.5L10.5 7.5L8 9.5M32 16.5H26M28 14.5L25.5 16.5L28 18.5"
              stroke="#60a5fa"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'mpesa':
      return (
        <span className="w-12 h-8 rounded-lg bg-gradient-to-br from-[#0f4c2a] via-[#0b3820] to-[#072415] border border-emerald-400/45 shadow-[inset_0_1px_0_rgba(110,231,183,0.2)] inline-flex items-center justify-center shrink-0">
          <svg className="w-8 h-6" viewBox="0 0 40 28" fill="none" aria-hidden="true">
            {/* Mobile phone body */}
            <rect x="7" y="4" width="13" height="20" rx="2.5" fill="#051b11" stroke="#34d399" strokeWidth="1.6" />
            <rect x="9.5" y="7" width="8" height="11" rx="1" fill="#10b981" fillOpacity="0.28" />
            <circle cx="13.5" cy="21" r="1" fill="#6ee7b7" />
            {/* Signature red/green fast transfer arrow */}
            <path
              d="M17 14H31M27 10L31.5 14L27 18"
              stroke="#ef4444"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M23 9.5C25.2 9.5 27 11.5 27 14"
              stroke="#6ee7b7"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        </span>
      );
    case 'airtel':
      return (
        <span className="w-12 h-8 rounded-lg bg-gradient-to-br from-[#c8102e] via-[#9e0c24] to-[#680717] border border-red-300/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] inline-flex items-center justify-center shrink-0">
          <svg className="w-7 h-6" viewBox="0 0 36 28" fill="none" aria-hidden="true">
            {/* Iconic flowing Airtel ribbon wave */}
            <path
              d="M8 20.5C9.5 13 16.5 6.5 24 6.5C27.5 6.5 29.2 9 27.5 12.2C25.8 15.4 20.5 17.6 15.5 16.4C13.2 15.8 12.5 13.8 14.5 12.4C16.8 10.8 21.2 11.8 22.8 15.5C24 18.2 26.2 20.2 29 20.5"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'orange':
      return (
        <span className="w-12 h-8 rounded-lg bg-gradient-to-br from-[#ff7900] via-[#e86500] to-[#b84b00] border border-orange-200/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] inline-flex items-center justify-center shrink-0">
          <svg className="w-7 h-6" viewBox="0 0 36 28" fill="none" aria-hidden="true">
            {/* Geometric Orange Money dual-arrow emblem */}
            <rect x="7" y="4" width="22" height="20" rx="3" fill="#0d1117" fillOpacity="0.22" />
            <path
              d="M11 11.5H24M20.5 8L24.5 11.5L20.5 15"
              stroke="#ffffff"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M25 18H12M15.5 14.5L11.5 18L15.5 21.5"
              stroke="#111827"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
  }
}

