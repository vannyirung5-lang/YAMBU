import React, { useId } from 'react';

interface CountryFlagBgProps {
  code: string;
  className?: string;
}

/**
 * High-precision official vector flags rendered as atmospheric full-bleed card backgrounds.
 * 100% inline SVG (zero network calls, CSP-compliant, crisp on Retina displays).
 */
export function CountryFlagBg({ code, className = '' }: CountryFlagBgProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `flag-clip-${code}-${uid}`;

  switch (code) {
    case 'JP':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <rect width="300" height="200" fill="#F8FAFC" />
          <circle cx="172" cy="100" r="56" fill="#BC002D" />
        </svg>
      );

    case 'CN':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <rect width="300" height="200" fill="#DE2910" />
          {/* Large star */}
          <polygon
            points="60,26 67,48 90,48 71,61 78,83 60,69 42,83 49,61 30,48 53,48"
            fill="#FFDE00"
          />
          {/* 4 smaller stars in official arc */}
          <g fill="#FFDE00">
            <polygon points="108,16 111,24 119,24 112,29 115,37 108,32 101,37 104,29 97,24 105,24" transform="rotate(23 108 27)" />
            <polygon points="126,38 129,46 137,46 130,51 133,59 126,54 119,59 122,51 115,46 123,46" transform="rotate(45 126 49)" />
            <polygon points="126,68 129,76 137,76 130,81 133,89 126,84 119,89 122,81 115,76 123,76" transform="rotate(69 126 79)" />
            <polygon points="108,90 111,98 119,98 112,103 115,111 108,106 101,111 104,103 97,98 105,98" transform="rotate(20 108 101)" />
          </g>
        </svg>
      );

    case 'AE':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <rect width="300" height="67" y="0" fill="#00732F" />
          <rect width="300" height="67" y="67" fill="#FFFFFF" />
          <rect width="300" height="66" y="134" fill="#111827" />
          <rect width="78" height="200" x="0" y="0" fill="#FF0000" />
        </svg>
      );

    case 'SG':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <rect width="300" height="100" y="0" fill="#EF3340" />
          <rect width="300" height="100" y="100" fill="#FFFFFF" />
          {/* White crescent */}
          <circle cx="76" cy="50" r="32" fill="#FFFFFF" />
          <circle cx="88" cy="50" r="28" fill="#EF3340" />
          {/* 5 white stars in pentagon */}
          <g fill="#FFFFFF">
            <polygon points="102,28 104.2,34.5 111,34.5 105.5,38.5 107.6,45 102,41 96.4,45 98.5,38.5 93,34.5 99.8,34.5" />
            <polygon points="120,41 122.2,47.5 129,47.5 123.5,51.5 125.6,58 120,54 114.4,58 116.5,51.5 111,47.5 117.8,47.5" />
            <polygon points="84,41 86.2,47.5 93,47.5 87.5,51.5 89.6,58 84,54 78.4,58 80.5,51.5 75,47.5 81.8,47.5" />
            <polygon points="113,62 115.2,68.5 122,68.5 116.5,72.5 118.6,79 113,75 107.4,79 109.5,72.5 104,68.5 110.8,68.5" />
            <polygon points="91,62 93.2,68.5 100,68.5 94.5,72.5 96.6,79 91,75 85.4,79 87.5,72.5 82,68.5 88.8,68.5" />
          </g>
        </svg>
      );

    case 'TH':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <rect width="300" height="33.5" y="0" fill="#A51931" />
          <rect width="300" height="33.5" y="33.5" fill="#F4F5F8" />
          <rect width="300" height="66" y="67" fill="#2D2A4A" />
          <rect width="300" height="33.5" y="133" fill="#F4F5F8" />
          <rect width="300" height="33.5" y="166.5" fill="#A51931" />
        </svg>
      );

    case 'KR':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <rect width="300" height="200" fill="#FFFFFF" />
          {/* Taegeuk emblem slightly shifted right so left copy stays clean */}
          <g transform="translate(174 100)">
            <circle r="44" fill="#CD2E3A" />
            <path d="M-44 0 A44 44 0 0 0 44 0 A22 22 0 0 0 0 0 A22 22 0 0 1 -44 0 Z" fill="#0047A0" />
            <circle cx="-22" cy="0" r="22" fill="#CD2E3A" />
            <circle cx="22" cy="0" r="22" fill="#0047A0" />
          </g>
          {/* 4 Trigrams */}
          <g stroke="#111827" strokeWidth="6" strokeLinecap="butt">
            {/* Top-left: Geon (3 solid) */}
            <g transform="translate(106 54) rotate(-56)">
              <line x1="-18" y1="-10" x2="18" y2="-10" />
              <line x1="-18" y1="0" x2="18" y2="0" />
              <line x1="-18" y1="10" x2="18" y2="10" />
            </g>
            {/* Top-right: Gam (broken, solid, broken) */}
            <g transform="translate(242 54) rotate(56)">
              <line x1="-18" y1="-10" x2="-3" y2="-10" />
              <line x1="3" y1="-10" x2="18" y2="-10" />
              <line x1="-18" y1="0" x2="18" y2="0" />
              <line x1="-18" y1="10" x2="-3" y2="10" />
              <line x1="3" y1="10" x2="18" y2="10" />
            </g>
            {/* Bottom-left: Ri (solid, broken, solid) */}
            <g transform="translate(106 146) rotate(56)">
              <line x1="-18" y1="-10" x2="18" y2="-10" />
              <line x1="-18" y1="0" x2="-3" y2="0" />
              <line x1="3" y1="0" x2="18" y2="0" />
              <line x1="-18" y1="10" x2="18" y2="10" />
            </g>
            {/* Bottom-right: Gon (3 broken) */}
            <g transform="translate(242 146) rotate(-56)">
              <line x1="-18" y1="-10" x2="-3" y2="-10" />
              <line x1="3" y1="-10" x2="18" y2="-10" />
              <line x1="-18" y1="0" x2="-3" y2="0" />
              <line x1="3" y1="0" x2="18" y2="0" />
              <line x1="-18" y1="10" x2="-3" y2="10" />
              <line x1="3" y1="10" x2="18" y2="10" />
            </g>
          </g>
        </svg>
      );

    case 'UK':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <defs>
            <clipPath id={clipId}>
              <rect width="300" height="200" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <rect width="300" height="200" fill="#012169" />
            {/* White diagonals */}
            <path d="M0,0 L300,200 M300,0 L0,200" stroke="#FFFFFF" strokeWidth="38" />
            {/* Red diagonals */}
            <path d="M0,0 L150,100" stroke="#C8102E" strokeWidth="14" transform="translate(0, 8)" />
            <path d="M300,200 L150,100" stroke="#C8102E" strokeWidth="14" transform="translate(0, -8)" />
            <path d="M300,0 L150,100" stroke="#C8102E" strokeWidth="14" transform="translate(0, -8)" />
            <path d="M0,200 L150,100" stroke="#C8102E" strokeWidth="14" transform="translate(0, 8)" />
            {/* White St George cross */}
            <path d="M150,0 V200 M0,100 H300" stroke="#FFFFFF" strokeWidth="62" />
            {/* Red St George cross */}
            <path d="M150,0 V200 M0,100 H300" stroke="#C8102E" strokeWidth="38" />
          </g>
        </svg>
      );

    case 'ZA':
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <defs>
            <clipPath id={clipId}>
              <rect width="300" height="200" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <rect width="300" height="100" y="0" fill="#E03C31" />
            <rect width="300" height="100" y="100" fill="#001489" />
            {/* White fimbriation of Y-pall */}
            <path d="M0,0 L125,100 L0,200" fill="none" stroke="#FFFFFF" strokeWidth="66" />
            <line x1="120" y1="100" x2="300" y2="100" stroke="#FFFFFF" strokeWidth="66" />
            {/* Green Y-pall */}
            <path d="M0,0 L125,100 L0,200" fill="none" stroke="#007749" strokeWidth="42" />
            <line x1="118" y1="100" x2="300" y2="100" stroke="#007749" strokeWidth="42" />
            {/* Gold fimbriation & black hoist triangle */}
            <polygon points="0,24 94,100 0,176" fill="#FFB81C" />
            <polygon points="0,42 72,100 0,158" fill="#000000" />
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
          <rect width="300" height="200" fill="#0b2345" />
        </svg>
      );
  }
}
