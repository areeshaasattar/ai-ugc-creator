import { BrandMark } from "@/components/ui/BrandMark";

type HeroPortraitPlaceholderProps = {
  alt: string;
};

/**
 * Original placeholder artwork shown until /images/hero-creator.webp is supplied.
 * A cinematic product still-life in the brand palette — no external assets.
 */
export function HeroPortraitPlaceholder({ alt }: HeroPortraitPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${alt} (placeholder artwork)`}
      data-placeholder="hero-creator.webp"
      className="absolute inset-0"
    >
      <svg
        viewBox="0 0 600 750"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="hp-bg" cx="62%" cy="32%" r="88%">
            <stop offset="0%" stopColor="#7E5837" />
            <stop offset="34%" stopColor="#442E1F" />
            <stop offset="72%" stopColor="#1C1410" />
            <stop offset="100%" stopColor="#0D0C0B" />
          </radialGradient>
          <radialGradient id="hp-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8C49C" stopOpacity="0.7" />
            <stop offset="45%" stopColor="#C9A477" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#C9A477" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hp-vignette" cx="50%" cy="46%" r="76%">
            <stop offset="58%" stopColor="#0D0C0B" stopOpacity="0" />
            <stop offset="100%" stopColor="#0D0C0B" stopOpacity="0.88" />
          </radialGradient>
          <linearGradient id="hp-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F8EBDC" stopOpacity="0.92" />
            <stop offset="16%" stopColor="#E1C5A4" stopOpacity="0.62" />
            <stop offset="52%" stopColor="#9A7657" stopOpacity="0.4" />
            <stop offset="84%" stopColor="#E8C49C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6B4E36" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="hp-liquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0CDA4" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#C9986A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#9C7049" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="hp-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8E2C6" />
            <stop offset="45%" stopColor="#C9A477" />
            <stop offset="100%" stopColor="#84633F" />
          </linearGradient>
          <linearGradient id="hp-bulb" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6E5037" />
            <stop offset="40%" stopColor="#2B1E16" />
            <stop offset="100%" stopColor="#4B3524" />
          </linearGradient>
          <linearGradient id="hp-plinth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#523B2A" />
            <stop offset="45%" stopColor="#2A1E16" />
            <stop offset="100%" stopColor="#150F0C" />
          </linearGradient>
          <linearGradient id="hp-silk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9A477" stopOpacity="0" />
            <stop offset="30%" stopColor="#E8C49C" stopOpacity="0.5" />
            <stop offset="58%" stopColor="#A67C52" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#E8C49C" stopOpacity="0" />
          </linearGradient>
          <filter id="hp-blur-lg" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <filter id="hp-blur-sm" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* Studio backdrop */}
        <rect width="600" height="750" fill="url(#hp-bg)" />

        {/* Halo */}
        <circle cx="300" cy="322" r="214" fill="url(#hp-glow)" opacity="0.6" />
        <circle cx="300" cy="322" r="198" fill="none" stroke="#E8C49C" strokeOpacity="0.42" strokeWidth="1.2" />
        <circle cx="300" cy="322" r="182" fill="none" stroke="#C9A477" strokeOpacity="0.18" strokeWidth="1" />
        <path
          d="M130 222 A 198 198 0 0 1 400 148"
          fill="none"
          stroke="#F8E2C6"
          strokeOpacity="0.7"
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#hp-blur-sm)"
        />

        {/* Bokeh */}
        <circle cx="112" cy="168" r="26" fill="#E8C49C" opacity="0.16" filter="url(#hp-blur-sm)" />
        <circle cx="486" cy="118" r="38" fill="#C9A477" opacity="0.12" filter="url(#hp-blur-lg)" />
        <circle cx="516" cy="410" r="22" fill="#E8C49C" opacity="0.14" filter="url(#hp-blur-sm)" />
        <circle cx="92" cy="474" r="30" fill="#C9A477" opacity="0.1" filter="url(#hp-blur-lg)" />

        {/* Sparkles */}
        <g fill="#F6DFC2">
          <path d="M12 0c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z" transform="translate(146 236) scale(0.8)" opacity="0.8" />
          <path d="M12 0c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z" transform="translate(430 160) scale(1)" opacity="0.85" />
          <path d="M12 0c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z" transform="translate(462 322) scale(0.62)" opacity="0.6" />
          <path d="M12 0c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z" transform="translate(176 416) scale(0.5)" opacity="0.55" />
        </g>

        {/* Pedestal */}
        <ellipse cx="300" cy="618" rx="190" ry="26" fill="#000" opacity="0.6" filter="url(#hp-blur-lg)" />
        <rect x="196" y="606" width="208" height="28" rx="12" fill="#130E0B" />
        <rect x="166" y="560" width="268" height="52" rx="16" fill="url(#hp-plinth)" />
        <rect x="176" y="561" width="248" height="2.5" rx="1.25" fill="#E8C49C" opacity="0.5" />
        <ellipse cx="300" cy="560" rx="70" ry="8" fill="#000" opacity="0.55" />

        {/* Serum bottle */}
        <g>
          {/* dropper bulb */}
          <rect x="280" y="212" width="40" height="60" rx="20" fill="url(#hp-bulb)" />
          <ellipse cx="291" cy="232" rx="5.5" ry="14" fill="#E8C49C" opacity="0.4" />
          {/* gold collar */}
          <rect x="271" y="268" width="58" height="36" rx="8" fill="url(#hp-gold)" />
          <rect x="271" y="299" width="58" height="5" rx="2.5" fill="#5E4429" opacity="0.55" />
          <g stroke="#5E4429" strokeOpacity="0.3" strokeWidth="1">
            <line x1="284" y1="272" x2="284" y2="300" />
            <line x1="300" y1="270" x2="300" y2="300" />
            <line x1="316" y1="272" x2="316" y2="300" />
          </g>
          {/* neck */}
          <rect x="283" y="303" width="34" height="28" fill="url(#hp-glass)" />
          {/* body */}
          <path
            d="M284 320 L254 340 C242 348 236 360 236 374 L236 532 C236 548 248 560 264 560 L336 560 C352 560 364 548 364 532 L364 374 C364 360 358 348 346 340 L316 320 Z"
            fill="url(#hp-glass)"
            stroke="#FFF3E2"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          {/* liquid */}
          <rect x="245" y="392" width="110" height="159" rx="18" fill="url(#hp-liquid)" opacity="0.85" />
          <ellipse cx="300" cy="392" rx="55" ry="5.5" fill="#F8E2C6" opacity="0.55" />
          {/* pipette */}
          <rect x="296" y="320" width="8" height="170" rx="4" fill="#F8EBDC" opacity="0.32" />
          {/* glass highlights */}
          <rect x="246" y="348" width="7" height="196" rx="3.5" fill="#FFF7EC" opacity="0.4" />
          <rect x="352" y="352" width="3" height="184" rx="1.5" fill="#FFF7EC" opacity="0.22" />
          {/* label */}
          <rect x="251" y="404" width="98" height="112" rx="10" fill="#F5EADC" />
          <rect x="257" y="410" width="86" height="100" rx="6" fill="none" stroke="#C9A477" strokeOpacity="0.6" />
          <path
            d="M300 421c.9 4.9 3.4 7.5 8.6 8.1-5.2.6-7.7 3.2-8.6 8.1-.9-4.9-3.4-7.5-8.6-8.1 5.2-.6 7.7-3.2 8.6-8.1Z"
            fill="#B58A5C"
          />
          <text x="300" y="463" textAnchor="middle" className="font-serif" fontSize="13" letterSpacing="3.2" fill="#33251B">
            SERUM
          </text>
          <rect x="278" y="472" width="44" height="1" fill="#C9A477" />
          <text x="300" y="492" textAnchor="middle" fontSize="8" letterSpacing="2.6" fill="#8B6F55">
            NO. 05
          </text>
        </g>

        {/* Silk ribbon sweep */}
        <path
          d="M-20 660 C 110 608 232 700 362 666 S 560 612 640 660 L640 770 L-20 770 Z"
          fill="url(#hp-silk)"
          opacity="0.55"
        />
        <path
          d="M-20 660 C 110 608 232 700 362 666 S 560 612 640 660"
          fill="none"
          stroke="#F8E2C6"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M-20 704 C 130 654 260 744 420 704 S 580 672 640 706 L640 770 L-20 770 Z"
          fill="#0D0C0B"
          opacity="0.6"
        />

        {/* Vignette */}
        <rect width="600" height="750" fill="url(#hp-vignette)" />
      </svg>
      <BrandMark className="absolute bottom-5 left-1/2 h-4 w-4 -translate-x-1/2 text-gold/50" />
    </div>
  );
}
