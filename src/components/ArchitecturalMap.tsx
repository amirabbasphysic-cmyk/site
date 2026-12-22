import { Language, translations } from '../data/content';

interface ArchitecturalMapProps {
  lang: Language;
  onCopyCoords: () => void;
}

export function ArchitecturalMap({ lang, onCopyCoords }: ArchitecturalMapProps) {
  const t = translations[lang];

  return (
    <div
      onClick={onCopyCoords}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onCopyCoords();
        }
      }}
      aria-label={t.map_caption}
      className="relative w-full h-full min-h-[320px] flex-1 bg-surface-container-lowest overflow-hidden cursor-pointer group"
    >
      <svg
        viewBox="0 0 800 480"
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={t.map_caption}
      >
        <defs>
          <radialGradient id="saya-map-glow" cx="54%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#b4885d" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#201f20" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0e0e0f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="480" fill="#101011" />
        <rect width="800" height="480" fill="url(#saya-map-glow)" />

        {/* Architectural block parcels */}
        <g fill="#171617" stroke="#2f2924" strokeWidth="1">
          <polygon points="40,30 210,20 190,145 25,130" />
          <polygon points="240,18 425,10 400,155 215,148" />
          <polygon points="455,15 655,25 630,170 432,158" />
          <polygon points="680,30 785,40 770,180 658,172" />
          <polygon points="15,160 185,175 162,310 10,295" />
          <polygon points="212,178 392,186 368,312 190,308" />
          <polygon points="424,188 625,198 602,326 398,316" />
          <polygon points="652,202 785,212 770,342 630,330" />
          <polygon points="15,328 158,340 135,465 10,455" />
          <polygon points="186,342 365,346 340,470 162,466" />
          <polygon points="394,348 595,358 574,472 370,470" />
          <polygon points="624,360 782,368 770,472 602,472" />
        </g>

        {/* Secondary fine grid lines */}
        <g stroke="#3d342d" strokeWidth="1.2" opacity="0.65" fill="none">
          <path d="M 0 110 Q 250 120 800 95" />
          <path d="M 0 265 Q 320 278 800 248" />
          <path d="M 0 400 Q 400 412 800 390" />
          <path d="M 110 0 L 80 480" />
          <path d="M 295 0 L 265 480" />
          <path d="M 525 0 L 495 480" />
          <path d="M 710 0 L 685 480" />
        </g>

        {/* Topographic contour arcs */}
        <g stroke="#50453b" strokeWidth="0.8" strokeDasharray="3 6" opacity="0.45" fill="none">
          <ellipse cx="432" cy="230" rx="115" ry="72" />
          <ellipse cx="432" cy="230" rx="195" ry="125" />
          <ellipse cx="432" cy="230" rx="285" ry="185" />
        </g>

        {/* Major arteries */}
        <g fill="none" strokeLinecap="round">
          {/* Valiasr Ave axis */}
          <path d="M 218 0 Q 202 240 162 480" stroke="#7c5730" strokeWidth="3.5" opacity="0.7" />
          {/* Fereshteh St. axis */}
          <path d="M 0 218 C 210 214, 340 228, 432 230 S 660 224, 800 236" stroke="#b4885d" strokeWidth="4" />
          {/* Modares Highway hint */}
          <path d="M 650 0 C 642 180, 622 330, 598 480" stroke="#50453b" strokeWidth="3" />
        </g>

        {/* Sanctuary pin */}
        <g transform="translate(432, 230)">
          <circle r="34" fill="#b4885d" fillOpacity="0.12" stroke="#eebd8e" strokeOpacity="0.4" strokeWidth="1" />
          <circle r="16" fill="#1c1b1c" stroke="#eebd8e" strokeWidth="1.5" />
          <circle r="4.5" fill="#eebd8e" />
        </g>

        {/* Subtle district & street typography */}
        <text
          x="432"
          y="174"
          textAnchor="middle"
          fill="#d4c4b7"
          fontSize="11"
          letterSpacing={lang === 'fa' ? '0' : '3.5'}
          fontFamily={
            lang === 'fa' ? "'Vazirmatn', sans-serif" : "'Plus Jakarta Sans', sans-serif"
          }
          opacity="0.75"
        >
          {t.map_district}
        </text>
        <text
          x="520"
          y="216"
          fill="#eebd8e"
          fontSize="11"
          letterSpacing={lang === 'fa' ? '0' : '1.8'}
          fontFamily={
            lang === 'fa' ? "'Vazirmatn', sans-serif" : "'Plus Jakarta Sans', sans-serif"
          }
          opacity="0.9"
        >
          {t.map_street_primary}
        </text>
        <text
          x="185"
          y="385"
          fill="#9c8e83"
          fontSize="10"
          letterSpacing={lang === 'fa' ? '0' : '1.5'}
          transform="rotate(-84 185 385)"
          fontFamily={
            lang === 'fa' ? "'Vazirmatn', sans-serif" : "'Plus Jakarta Sans', sans-serif"
          }
          opacity="0.8"
        >
          {t.map_street_cross}
        </text>

        {/* Minimal compass mark */}
        <g transform="translate(742, 56)" stroke="#9c8e83" strokeWidth="1" fill="none" opacity="0.8">
          <circle r="18" stroke="#50453b" />
          <path d="M 0 -13 L 0 13 M -5 0 L 5 0" />
          <polygon points="0,-13 -3,-4 3,-4" fill="#eebd8e" stroke="none" />
        </g>

        {/* Scale bar */}
        <g transform="translate(36, 442)" stroke="#9c8e83" strokeWidth="1" opacity="0.7">
          <line x1="0" y1="0" x2="72" y2="0" />
          <line x1="0" y1="-4" x2="0" y2="4" />
          <line x1="72" y1="-4" x2="72" y2="4" />
          <text
            x="0"
            y="-10"
            fill="#9c8e83"
            fontSize="9"
            letterSpacing="1"
            stroke="none"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            200 m
          </text>
        </g>
      </svg>
    </div>
  );
}
