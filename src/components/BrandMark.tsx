import React, { useId } from 'react';

export function YambuLogo({ className = 'h-9 w-auto' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const goldId = `yb-gold-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e6d4a3" />
          <stop offset="100%" stopColor="#c9a34a" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="10"
        fill="#0b2345"
        stroke={`url(#${goldId})`}
        strokeWidth="1.8"
      />
      <path
        d="M12.5 13L18.5 22.5V31M24.5 13L18.5 22.5"
        stroke={`url(#${goldId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 13H32C34 13 35.2 14.1 35.2 15.8C35.2 17.3 34.2 18.2 32.8 18.6C34.5 19 35.6 20.1 35.6 21.9C35.6 23.9 34.1 25.2 31.8 25.2H27.5V13Z"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M27.5 18.8H32" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 30.5H35.5" stroke={`url(#${goldId})`} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function BrandIcon({ brand }: { brand: string }) {
  const uid = useId().replace(/:/g, '');
  const chromeId = `chrome-${uid}`;

  switch (brand) {
    case 'Toyota':
      return (
        <svg className="w-14 h-9" viewBox="0 0 68 44" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={chromeId} x1="8" y1="4" x2="60" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#d8e2ee" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          {/* Authentic Toyota triple-ellipse emblem */}
          <ellipse cx="34" cy="22" rx="28" ry="17.5" stroke={`url(#${chromeId})`} strokeWidth="3" />
          <ellipse cx="34" cy="22" rx="6.4" ry="16" stroke={`url(#${chromeId})`} strokeWidth="2.7" />
          <ellipse cx="34" cy="14.5" rx="18.5" ry="5.5" stroke={`url(#${chromeId})`} strokeWidth="2.6" />
        </svg>
      );
    case 'Mercedes-Benz':
      return (
        <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={chromeId} x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="19.5" stroke={`url(#${chromeId})`} strokeWidth="2.4" />
          <circle cx="24" cy="24" r="17.2" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
          {/* Faceted 3-pointed star */}
          <polygon points="24,6 26.7,22.3 24,24" fill="#ffffff" />
          <polygon points="24,6 21.3,22.3 24,24" fill="#9fb0c7" />
          <polygon points="39.6,33 24,26.8 24,24" fill="#9fb0c7" />
          <polygon points="39.6,33 26.7,22.3 24,24" fill="#f1f5f9" />
          <polygon points="8.4,33 21.3,22.3 24,24" fill="#ffffff" />
          <polygon points="8.4,33 24,26.8 24,24" fill="#9fb0c7" />
        </svg>
      );
    case 'BMW':
      return (
        <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="#0b0f17" stroke="#d8e2ee" strokeWidth="2" />
          <circle cx="24" cy="24" r="12.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          {/* Bavarian blue quadrants */}
          <path d="M24 12.2A11.8 11.8 0 0 1 35.8 24H24V12.2Z" fill="#1c69d4" />
          <path d="M24 35.8A11.8 11.8 0 0 1 12.2 24H24V35.8Z" fill="#1c69d4" />
          <path d="M24 12.2V35.8M12.2 24H35.8" stroke="#cbd5e1" strokeWidth="0.9" />
          {/* Crisp B M W top rim lettering */}
          <text
            x="13.2"
            y="14.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="5.4"
            fontWeight="800"
            fontFamily="Archivo, system-ui, sans-serif"
            transform="rotate(-38 13.2 14.5)"
          >
            B
          </text>
          <text
            x="24"
            y="10.2"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="5.4"
            fontWeight="800"
            fontFamily="Archivo, system-ui, sans-serif"
          >
            M
          </text>
          <text
            x="34.8"
            y="14.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="5.4"
            fontWeight="800"
            fontFamily="Archivo, system-ui, sans-serif"
            transform="rotate(38 34.8 14.5)"
          >
            W
          </text>
        </svg>
      );
    case 'Volkswagen':
      return (
        <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="19.5" fill="#001e50" stroke="#e2e8f0" strokeWidth="2.4" />
          {/* Upper V */}
          <path
            d="M17.2 8.2L24 22.8L30.8 8.2"
            stroke="#ffffff"
            strokeWidth="2.7"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
          {/* Lower W separated by clean gap */}
          <path
            d="M11.6 12.6L19.8 33.4L24 25.2L28.2 33.4L36.4 12.6"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case 'Nissan':
      return (
        <svg className="w-14 h-10" viewBox="0 0 64 44" fill="none" aria-hidden="true">
          {/* Modern Nissan open-ring chrome emblem */}
          <path
            d="M15.5 14.5A17.5 17.5 0 0 1 48.5 14.5"
            stroke="#e2e8f0"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M48.5 29.5A17.5 17.5 0 0 1 15.5 29.5"
            stroke="#e2e8f0"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <text
            x="32"
            y="25.2"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="9.2"
            fontWeight="800"
            letterSpacing="2.4"
            fontFamily="Archivo, system-ui, sans-serif"
          >
            NISSAN
          </text>
        </svg>
      );
    case 'Audi':
      return (
        <svg className="w-16 h-9" viewBox="0 0 76 30" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={chromeId} x1="4" y1="4" x2="72" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <circle cx="15" cy="15" r="10.2" stroke={`url(#${chromeId})`} strokeWidth="2.5" />
          <circle cx="30" cy="15" r="10.2" stroke={`url(#${chromeId})`} strokeWidth="2.5" />
          <circle cx="45" cy="15" r="10.2" stroke={`url(#${chromeId})`} strokeWidth="2.5" />
          <circle cx="60" cy="15" r="10.2" stroke={`url(#${chromeId})`} strokeWidth="2.5" />
        </svg>
      );
    case 'Mitsubishi':
      return (
        <svg className="w-11 h-10" viewBox="0 0 48 44" fill="#e60012" aria-hidden="true">
          {/* Mathematically exact 120-degree three-diamond emblem */}
          <polygon points="24,7 29.5,16.5 24,26 18.5,16.5" />
          <polygon points="24,26 13,26 7.5,35.5 18.5,35.5" />
          <polygon points="24,26 35,26 40.5,35.5 29.5,35.5" />
        </svg>
      );
    case 'Suzuki':
      return (
        <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          {/* Iconic geometric Suzuki crimson S */}
          <path
            d="M36.5 14.5L24.5 6.5L11.5 15.2C14.5 17.6 18.5 17.8 22.8 20.6L28.5 24.4L19.6 29.8L11.5 24.6L11.5 33.5L23.5 41.5L36.5 32.8C33.5 30.4 29.5 30.2 25.2 27.4L19.5 23.6L28.4 18.2L36.5 23.4V14.5Z"
            fill="#e30613"
          />
        </svg>
      );
    case 'Hyundai':
      return (
        <svg className="w-14 h-9" viewBox="0 0 68 38" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={chromeId} x1="6" y1="5" x2="62" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#d8e2ee" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <ellipse cx="34" cy="19" rx="28.5" ry="14.5" stroke={`url(#${chromeId})`} strokeWidth="2.8" />
          {/* Slanted italic H handshake silhouette */}
          <path
            d="M21 29.5C23.5 21 26.5 13 30.5 8.5M47 8.5C44.5 17 41.5 25 37.5 29.5M23.5 21.5C29.5 16.5 38.5 21.5 44.5 16.5"
            stroke={`url(#${chromeId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Kia':
      return (
        <svg className="w-16 h-9" viewBox="0 0 80 30" fill="none" aria-hidden="true">
          {/* Modern 2021+ continuous geometric KIA emblem */}
          <path
            d="M8 23V9.2L12.5 7V15.4L24.5 7H30.8L19.6 15L29.2 23H23.2L15.8 16.8L12.5 19.1V23H8ZM36 23V9.2L40.5 7V23H36ZM46 23L58.5 7H64L72 23H66.8L64.8 18.8H54.2L51 23H46ZM57.2 14.8H63L60.2 9.2L57.2 14.8Z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'Land Rover':
      return (
        <svg className="w-16 h-9" viewBox="0 0 72 38" fill="none" aria-hidden="true">
          <ellipse cx="36" cy="19" rx="32" ry="15.5" fill="#005a2b" stroke="#e2e8f0" strokeWidth="2.2" />
          <ellipse cx="36" cy="19" rx="28.8" ry="12.6" stroke="rgba(226,232,240,0.65)" strokeWidth="0.9" />
          <text
            x="28"
            y="16.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="7.4"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="Archivo, system-ui, sans-serif"
          >
            LAND
          </text>
          <text
            x="43"
            y="25"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="7.4"
            fontWeight="800"
            letterSpacing="0.9"
            fontFamily="Archivo, system-ui, sans-serif"
          >
            ROVER
          </text>
        </svg>
      );
    default:
      return (
        <svg className="w-16 h-9" viewBox="0 0 72 38" fill="none" aria-hidden="true">
          <ellipse cx="36" cy="19" rx="32" ry="15.5" fill="#003478" stroke="#e2e8f0" strokeWidth="2.2" />
          <ellipse cx="36" cy="19" rx="28.8" ry="12.6" stroke="rgba(226,232,240,0.65)" strokeWidth="0.9" />
          <text
            x="36"
            y="23.8"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontStyle="italic"
            fontSize="16"
            fontWeight="700"
            letterSpacing="0.5"
          >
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
        <line
          x1="16"
          y1="78"
          x2="204"
          y2="78"
          stroke="rgba(230,212,163,0.28)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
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
        Visuel indisponible
      </div>
    </div>
  );
}

export function PartCategoryVisual({ visualKey }: { visualKey: 'electric' | 'accessories' }) {
  const uid = useId().replace(/:/g, '');
  const altMetalId = `alt-metal-${uid}`;
  const copperId = `copper-coil-${uid}`;
  const lensShellId = `lens-shell-${uid}`;
  const ledGoldId = `led-gold-${uid}`;
  const glowId = `proj-glow-${uid}`;

  if (visualKey === 'electric') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0e203d] via-[#071426] to-[#040914] overflow-hidden">
        <svg
          className="relative w-32 h-24 sm:w-36 sm:h-28"
          viewBox="0 0 180 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={altMetalId} x1="25" y1="20" x2="155" y2="105" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d8e3f0" />
              <stop offset="50%" stopColor="#7b8ea8" />
              <stop offset="100%" stopColor="#354459" />
            </linearGradient>
            <linearGradient id={copperId} x1="55" y1="30" x2="125" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f2d68d" />
              <stop offset="55%" stopColor="#c98838" />
              <stop offset="100%" stopColor="#7d4a16" />
            </linearGradient>
          </defs>
          <path
            d="M16 42H40L48 50M16 76H36L46 66M164 40H142L134 48M164 78H140L132 70"
            stroke="#2e7df6"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="90" cy="60" r="39" fill="#0b172a" stroke={`url(#${altMetalId})`} strokeWidth="4.5" />
          <circle cx="90" cy="60" r="29" fill="#101f36" stroke={`url(#${copperId})`} strokeWidth="4" strokeDasharray="6 4" />
          <circle cx="90" cy="60" r="19" fill="#1a2c47" stroke="#9ab0cc" strokeWidth="2" />
          <circle cx="90" cy="60" r="10" fill={`url(#${altMetalId})`} />
          <circle cx="90" cy="60" r="4.5" fill="#071426" stroke="#e6d4a3" strokeWidth="1.5" />
          <path d="M93 38L84 61H91L87 82L98 57H91L93 38Z" fill="#f5de9d" stroke="#050d1a" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0e203d] via-[#071426] to-[#040914] overflow-hidden">
      <svg
        className="relative w-36 h-24 sm:w-40 sm:h-28"
        viewBox="0 0 180 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={lensShellId} x1="20" y1="24" x2="160" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#263854" />
            <stop offset="55%" stopColor="#0f1c30" />
            <stop offset="100%" stopColor="#060d18" />
          </linearGradient>
          <linearGradient id={ledGoldId} x1="30" y1="30" x2="155" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff3cf" />
            <stop offset="50%" stopColor="#e6c875" />
            <stop offset="100%" stopColor="#b58931" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#9cc8ff" />
            <stop offset="100%" stopColor="#1557a6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M22 68C26 42 48 28 84 26L144 30C156 32 162 42 158 58C154 76 136 90 104 92H44C28 92 20 82 22 68Z"
          fill={`url(#${lensShellId})`}
          stroke="#7f96b3"
          strokeWidth="2.4"
        />
        <path
          d="M32 67C35 47 54 36 84 34L138 38C146 39 150 46 147 58C144 71 129 82 102 83H48C37 83 30 76 32 67Z"
          fill="#071120"
          stroke="#273e61"
          strokeWidth="1.4"
        />
        <circle cx="72" cy="58" r="16" fill="#0d1b30" stroke={`url(#${ledGoldId})`} strokeWidth="2.6" />
        <circle cx="72" cy="58" r="10" fill={`url(#${glowId})`} />
        <circle cx="118" cy="57" r="14" fill="#0d1b30" stroke="#9cc8ff" strokeWidth="2.4" />
        <circle cx="118" cy="57" r="8.5" fill={`url(#${glowId})`} />
        <path
          d="M35 72C52 80 78 82 110 80C128 79 142 71 148 56"
          stroke={`url(#${ledGoldId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export type PaymentMethodId = 'mpesa' | 'airtel' | 'orange' | 'virement' | 'especes';

export function PaymentBadgeIcon({ id }: { id: PaymentMethodId }) {
  switch (id) {
    case 'mpesa':
      return (
        <span className="w-11 h-8 rounded-lg bg-[#0d3b22] border border-emerald-400/35 inline-flex items-center justify-center shrink-0">
          <svg className="w-7 h-5" viewBox="0 0 40 28" fill="none" aria-hidden="true">
            <rect x="7" y="4" width="13" height="20" rx="2.5" fill="#051b11" stroke="#34d399" strokeWidth="1.6" />
            <path
              d="M17 14H31M27 10L31.5 14L27 18"
              stroke="#ef4444"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case 'airtel':
      return (
        <span className="w-11 h-8 rounded-lg bg-[#9e0c24] border border-red-300/35 inline-flex items-center justify-center shrink-0">
          <svg className="w-6 h-5" viewBox="0 0 36 28" fill="none" aria-hidden="true">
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
        <span className="w-11 h-8 rounded-lg bg-[#d95f00] border border-orange-200/35 inline-flex items-center justify-center shrink-0">
          <svg className="w-6 h-5" viewBox="0 0 36 28" fill="none" aria-hidden="true">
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
    case 'virement':
      return (
        <span className="w-11 h-8 rounded-lg bg-[#152035] border border-[#e6d4a3]/35 inline-flex items-center justify-center shrink-0">
          <svg className="w-6 h-5" viewBox="0 0 36 24" fill="none" aria-hidden="true">
            <path d="M5 10L18 4L31 10H5Z" stroke="#e6d4a3" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M9 10V18M15 10V18M21 10V18M27 10V18M6 20H30" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 'especes':
      return (
        <span className="w-11 h-8 rounded-lg bg-[#172b24] border border-[#e6d4a3]/35 inline-flex items-center justify-center shrink-0">
          <svg className="w-6 h-5" viewBox="0 0 36 24" fill="none" aria-hidden="true">
            <rect x="4" y="5" width="28" height="14" rx="2.5" stroke="#e6d4a3" strokeWidth="1.6" />
            <circle cx="18" cy="12" r="3.5" stroke="#34d399" strokeWidth="1.6" />
            <path d="M8.5 9V15M27.5 9V15" stroke="#e6d4a3" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      );
  }
}
