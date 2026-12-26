type PortfolioPlaceholderProps = {
  /** Matches the portfolio item id: skincare | fragrance | wellness | food | fashion */
  id: string;
  alt: string;
};

const STAR_PATH =
  "M12 0c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z";

/**
 * Original category illustrations used until the real sample images are added.
 * Each one is a small editorial still-life in the brand palette.
 */
export function PortfolioPlaceholder({ id, alt }: PortfolioPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${alt} (placeholder artwork)`}
      data-placeholder={`sample-${id === "food" ? "food" : id}.webp`}
      className="h-full w-full"
    >
      {id === "fragrance" ? (
        <FragranceArt />
      ) : id === "wellness" ? (
        <WellnessArt />
      ) : id === "food" ? (
        <FoodArt />
      ) : id === "fashion" ? (
        <FashionArt />
      ) : (
        <SkincareArt />
      )}
    </div>
  );
}

/* ------------------------------- SKINCARE -------------------------------- */

function SkincareArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="sk-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6C8A8" />
          <stop offset="48%" stopColor="#C0966F" />
          <stop offset="100%" stopColor="#74513A" />
        </linearGradient>
        <radialGradient id="sk-light" cx="30%" cy="16%" r="62%">
          <stop offset="0%" stopColor="#FFF3E4" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFF3E4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sk-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E4E39" />
          <stop offset="100%" stopColor="#35241A" />
        </linearGradient>
        <linearGradient id="sk-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFCF7" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#F0E3D2" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#B7A088" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="sk-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8E2C6" />
          <stop offset="50%" stopColor="#C9A477" />
          <stop offset="100%" stopColor="#87663F" />
        </linearGradient>
        <linearGradient id="sk-jar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF8EF" />
          <stop offset="55%" stopColor="#E7D6C1" />
          <stop offset="100%" stopColor="#BFA98F" />
        </linearGradient>
        <filter id="sk-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#sk-bg)" />
      <rect width="400" height="500" fill="url(#sk-light)" />
      {/* arch backdrop */}
      <path d="M104 372 L104 188 A96 96 0 0 1 296 188 L296 372 Z" fill="#F8E7D4" opacity="0.26" />
      <path d="M118 372 L118 190 A82 82 0 0 1 282 190 L282 372" fill="none" stroke="#FFF3E4" strokeOpacity="0.35" />
      {/* foliage */}
      <g fill="#463122" opacity="0.55">
        <path d="M52 176 C 62 132 86 108 116 96" fill="none" stroke="#463122" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="68" cy="132" rx="27" ry="10" transform="rotate(-44 68 132)" />
        <ellipse cx="102" cy="108" rx="25" ry="9" transform="rotate(-24 102 108)" />
        <ellipse cx="56" cy="164" rx="22" ry="8" transform="rotate(-66 56 164)" />
      </g>
      {/* floor + stage */}
      <rect y="386" width="400" height="114" fill="url(#sk-floor)" />
      <ellipse cx="200" cy="394" rx="158" ry="26" fill="#EBCBA8" opacity="0.32" />
      <ellipse cx="200" cy="390" rx="152" ry="20" fill="none" stroke="#F8E2C6" strokeOpacity="0.4" />
      <ellipse cx="196" cy="392" rx="70" ry="11" fill="#2B1A10" opacity="0.5" filter="url(#sk-blur)" />
      <ellipse cx="278" cy="392" rx="44" ry="8" fill="#2B1A10" opacity="0.45" filter="url(#sk-blur)" />

      {/* jar */}
      <g>
        <rect x="244" y="316" width="68" height="76" rx="14" fill="url(#sk-jar)" />
        <rect x="246" y="294" width="64" height="28" rx="9" fill="url(#sk-gold)" />
        <rect x="252" y="299" width="22" height="4" rx="2" fill="#FFF6E8" opacity="0.55" />
        <rect x="252" y="334" width="52" height="46" rx="6" fill="#FCF6EE" />
        <path d={STAR_PATH} transform="translate(272 340) scale(0.5)" fill="#B58A5C" />
        <rect x="262" y="358" width="32" height="2" rx="1" fill="#C9A477" opacity="0.8" />
        <rect x="267" y="365" width="22" height="1.6" rx="0.8" fill="#B8A28C" />
        <rect x="270" y="370" width="16" height="1.6" rx="0.8" fill="#B8A28C" opacity="0.7" />
      </g>

      {/* serum bottle */}
      <g>
        <rect x="171" y="108" width="26" height="42" rx="13" fill="#F6EBDD" />
        <rect x="175" y="114" width="5" height="26" rx="2.5" fill="#FFF" opacity="0.7" />
        <rect x="165" y="146" width="38" height="24" rx="5" fill="url(#sk-gold)" />
        <rect x="165" y="165" width="38" height="4" rx="2" fill="#5E4429" opacity="0.5" />
        <path
          d="M178 170 L160 184 C151 190 148 199 148 210 L148 360 C148 376 160 388 176 388 L220 388 C236 388 248 376 248 360 L248 210 C248 199 245 190 236 184 L218 170 Z"
          fill="url(#sk-glass)"
          stroke="#FFFAF3"
          strokeOpacity="0.6"
        />
        <rect x="154" y="238" width="88" height="142" rx="14" fill="#F1DAC0" opacity="0.72" />
        <ellipse cx="198" cy="238" rx="44" ry="5" fill="#FFF6E8" opacity="0.7" />
        <rect x="193" y="172" width="8" height="70" rx="4" fill="#FFF" opacity="0.35" />
        <rect x="154" y="196" width="6" height="170" rx="3" fill="#FFF" opacity="0.55" />
        <rect x="158" y="258" width="80" height="92" rx="8" fill="#FCF7F0" />
        <rect x="162" y="262" width="72" height="84" rx="5" fill="none" stroke="#C9A477" strokeOpacity="0.55" />
        <path d={STAR_PATH} transform="translate(189 270) scale(0.75)" fill="#B58A5C" />
        <text x="198" y="306" textAnchor="middle" className="font-serif" fontSize="12.5" letterSpacing="3" fill="#4E3728">
          GLOW
        </text>
        <rect x="176" y="314" width="44" height="1" fill="#C9A477" />
        <text x="198" y="330" textAnchor="middle" fontSize="7" letterSpacing="2.4" fill="#96775D">
          SERUM
        </text>
      </g>

      <path d={STAR_PATH} transform="translate(314 140) scale(0.6)" fill="#FFF4E5" opacity="0.85" />
      <path d={STAR_PATH} transform="translate(84 250) scale(0.4)" fill="#FFF4E5" opacity="0.6" />
    </svg>
  );
}

/* ------------------------------- FRAGRANCE ------------------------------- */

function FragranceArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="fr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFC2B0" />
          <stop offset="48%" stopColor="#CF9180" />
          <stop offset="100%" stopColor="#7C4B44" />
        </linearGradient>
        <radialGradient id="fr-light" cx="50%" cy="14%" r="64%">
          <stop offset="0%" stopColor="#FFEADD" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFEADD" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fr-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8D5A50" />
          <stop offset="100%" stopColor="#3D2521" />
        </linearGradient>
        <linearGradient id="fr-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9D2B3" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#E09B78" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9A5A43" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="fr-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9E3C8" />
          <stop offset="48%" stopColor="#C9A477" />
          <stop offset="100%" stopColor="#8A6941" />
        </linearGradient>
        <filter id="fr-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#fr-bg)" />
      <rect width="400" height="500" fill="url(#fr-light)" />
      <path d="M116 368 L116 202 A84 84 0 0 1 284 202 L284 368 Z" fill="#FBE2D4" opacity="0.28" />
      <path d="M130 368 L130 204 A70 70 0 0 1 270 204 L270 368" fill="none" stroke="#FFEADD" strokeOpacity="0.35" />

      {/* petals */}
      <g opacity="0.55">
        <ellipse cx="72" cy="150" rx="34" ry="15" transform="rotate(-32 72 150)" fill="#FFD9C9" />
        <ellipse cx="100" cy="118" rx="22" ry="9" transform="rotate(18 100 118)" fill="#F7C3B1" />
        <ellipse cx="330" cy="122" rx="30" ry="13" transform="rotate(36 330 122)" fill="#FFD9C9" />
        <ellipse cx="338" cy="310" rx="26" ry="11" transform="rotate(-24 338 310)" fill="#F7C3B1" />
        <ellipse cx="62" cy="336" rx="30" ry="12" transform="rotate(28 62 336)" fill="#FFD9C9" />
      </g>

      <rect y="384" width="400" height="116" fill="url(#fr-floor)" />
      <ellipse cx="200" cy="392" rx="146" ry="24" fill="#F5CDBD" opacity="0.3" />
      <ellipse cx="200" cy="390" rx="140" ry="18" fill="none" stroke="#FFE1D3" strokeOpacity="0.35" />
      <ellipse cx="200" cy="390" rx="82" ry="11" fill="#3A1E18" opacity="0.5" filter="url(#fr-blur)" />

      {/* perfume bottle */}
      <g>
        <rect x="172" y="136" width="56" height="62" rx="10" fill="url(#fr-gold)" />
        <rect x="181" y="144" width="6" height="44" rx="3" fill="#FFF6E9" opacity="0.55" />
        <rect x="184" y="194" width="32" height="24" fill="url(#fr-gold)" />
        <rect x="176" y="204" width="48" height="15" rx="4" fill="url(#fr-gold)" />
        <rect x="176" y="215" width="48" height="3" fill="#6B4C2E" opacity="0.45" />
        <rect x="140" y="214" width="120" height="172" rx="18" fill="url(#fr-glass)" stroke="#FFF3E6" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M154 372 L154 250 C154 236 162 228 176 228 L188 228 L160 372 Z" fill="#FFF" opacity="0.22" />
        <rect x="243" y="240" width="5" height="116" rx="2.5" fill="#FFF" opacity="0.25" />
        <rect x="168" y="276" width="64" height="60" rx="8" fill="#FBEDE1" />
        <rect x="173" y="281" width="54" height="50" rx="5" fill="none" stroke="#C9A477" strokeOpacity="0.6" />
        <path d={STAR_PATH} transform="translate(193.5 285) scale(0.54)" fill="#B58A5C" />
        <text x="200" y="312" textAnchor="middle" className="font-serif" fontStyle="italic" fontSize="13" fill="#5B3A2E">
          No. 07
        </text>
        <text x="200" y="325" textAnchor="middle" fontSize="5.6" letterSpacing="1.6" fill="#96725F">
          EAU DE PARFUM
        </text>
      </g>

      <path d={STAR_PATH} transform="translate(118 176) scale(0.42)" fill="#FFF4E9" opacity="0.8" />
      <path d={STAR_PATH} transform="translate(302 208) scale(0.55)" fill="#FFF4E9" opacity="0.8" />
    </svg>
  );
}

/* -------------------------------- WELLNESS ------------------------------- */

function WellnessArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="wl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A9BFC2" />
          <stop offset="48%" stopColor="#678288" />
          <stop offset="100%" stopColor="#2D4148" />
        </linearGradient>
        <radialGradient id="wl-light" cx="72%" cy="14%" r="62%">
          <stop offset="0%" stopColor="#EAF6F2" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#EAF6F2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wl-pod" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7F989B" />
          <stop offset="100%" stopColor="#3B5359" />
        </linearGradient>
        <linearGradient id="wl-jar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEFCF8" />
          <stop offset="55%" stopColor="#ECE5DA" />
          <stop offset="100%" stopColor="#C6BBAC" />
        </linearGradient>
        <linearGradient id="wl-lid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FDF9F3" />
          <stop offset="55%" stopColor="#DCD0C0" />
          <stop offset="100%" stopColor="#B7A894" />
        </linearGradient>
        <filter id="wl-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#wl-bg)" />
      <rect width="400" height="500" fill="url(#wl-light)" />
      <circle cx="200" cy="212" r="122" fill="#E4F0ED" opacity="0.14" />
      <circle cx="200" cy="212" r="122" fill="none" stroke="#E4F0ED" strokeOpacity="0.3" />

      {/* soft foliage shadow */}
      <g fill="#22353B" opacity="0.28">
        <ellipse cx="44" cy="96" rx="62" ry="20" transform="rotate(-34 44 96)" />
        <ellipse cx="112" cy="52" rx="52" ry="16" transform="rotate(-18 112 52)" />
      </g>

      {/* podium */}
      <rect x="72" y="392" width="256" height="36" rx="18" fill="url(#wl-pod)" />
      <ellipse cx="200" cy="394" rx="128" ry="24" fill="#CBD9D6" />
      <ellipse cx="200" cy="394" rx="108" ry="18" fill="#B4C7C6" opacity="0.75" />
      <ellipse cx="200" cy="390" rx="66" ry="9" fill="#1C2C31" opacity="0.5" filter="url(#wl-blur)" />

      {/* supplement jar */}
      <g>
        <rect x="142" y="198" width="116" height="192" rx="26" fill="url(#wl-jar)" />
        <rect x="148" y="160" width="104" height="48" rx="12" fill="url(#wl-lid)" />
        <rect x="148" y="196" width="104" height="8" fill="#9A8B78" opacity="0.35" />
        <rect x="156" y="165" width="40" height="4" rx="2" fill="#FFF" opacity="0.7" />
        {/* label */}
        <rect x="156" y="246" width="88" height="106" rx="9" fill="#FFFDF9" />
        <rect x="161" y="251" width="78" height="96" rx="6" fill="none" stroke="#C9A477" strokeOpacity="0.55" />
        <path d={STAR_PATH} transform="translate(192 257) scale(0.66)" fill="#B58A5C" />
        <text x="200" y="301" textAnchor="middle" className="font-serif" fontSize="12.5" letterSpacing="3" fill="#36474A">
          DAILY
        </text>
        <rect x="176" y="309" width="48" height="1" fill="#C9A477" />
        <text x="200" y="323" textAnchor="middle" fontSize="6.2" letterSpacing="1.9" fill="#77878A">
          WELLNESS
        </text>
        <rect x="180" y="332" width="40" height="1.5" rx="0.75" fill="#C6D0CE" />
        <rect x="186" y="337" width="28" height="1.5" rx="0.75" fill="#C6D0CE" opacity="0.8" />
        {/* jar highlight */}
        <rect x="149" y="214" width="6" height="150" rx="3" fill="#FFF" opacity="0.55" />
      </g>

      {/* capsules */}
      <g>
        <g transform="translate(100 406) rotate(-24)">
          <ellipse cx="0" cy="4" rx="18" ry="7" fill="#16262B" opacity="0.4" filter="url(#wl-blur)" />
          <ellipse cx="-7" cy="0" rx="8" ry="6.5" fill="#EFD9B8" />
          <ellipse cx="7" cy="0" rx="8" ry="6.5" fill="#C9A477" />
          <ellipse cx="-7" cy="-2" rx="4" ry="1.6" fill="#FFF" opacity="0.5" />
        </g>
        <g transform="translate(302 412) rotate(16)">
          <ellipse cx="0" cy="4" rx="18" ry="7" fill="#16262B" opacity="0.4" filter="url(#wl-blur)" />
          <ellipse cx="-7" cy="0" rx="8" ry="6.5" fill="#EFD9B8" />
          <ellipse cx="7" cy="0" rx="8" ry="6.5" fill="#C9A477" />
          <ellipse cx="-7" cy="-2" rx="4" ry="1.6" fill="#FFF" opacity="0.5" />
        </g>
        <g transform="translate(280 380) rotate(-44) scale(0.85)">
          <ellipse cx="-7" cy="0" rx="8" ry="6.5" fill="#EFD9B8" />
          <ellipse cx="7" cy="0" rx="8" ry="6.5" fill="#C9A477" />
        </g>
      </g>

      <path d={STAR_PATH} transform="translate(310 150) scale(0.58)" fill="#F3FBF8" opacity="0.85" />
      <path d={STAR_PATH} transform="translate(88 190) scale(0.4)" fill="#F3FBF8" opacity="0.6" />
    </svg>
  );
}

/* ---------------------------- FOOD & BEVERAGE ---------------------------- */

function FoodArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="fd-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D59E64" />
          <stop offset="46%" stopColor="#90603A" />
          <stop offset="100%" stopColor="#38211A" />
        </linearGradient>
        <radialGradient id="fd-light" cx="26%" cy="18%" r="64%">
          <stop offset="0%" stopColor="#FFDDAF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFDDAF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fd-counter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E482C" />
          <stop offset="100%" stopColor="#22140C" />
        </linearGradient>
        <linearGradient id="fd-bag" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3E2C21" />
          <stop offset="55%" stopColor="#281B14" />
          <stop offset="100%" stopColor="#160F0C" />
        </linearGradient>
        <linearGradient id="fd-cup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#523624" />
          <stop offset="55%" stopColor="#31200F" />
          <stop offset="100%" stopColor="#1D120B" />
        </linearGradient>
        <filter id="fd-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#fd-bg)" />
      <rect width="400" height="500" fill="url(#fd-light)" />
      <circle cx="308" cy="96" r="46" fill="#FFD9A8" opacity="0.14" />
      <circle cx="116" cy="128" r="24" fill="#FFD9A8" opacity="0.14" />
      <circle cx="342" cy="196" r="15" fill="#FFD9A8" opacity="0.12" />
      <circle cx="196" cy="78" r="10" fill="#FFD9A8" opacity="0.12" />

      {/* counter */}
      <rect y="396" width="400" height="104" fill="url(#fd-counter)" />
      <rect y="396" width="400" height="1.5" fill="#F3CB98" opacity="0.38" />
      <ellipse cx="180" cy="394" rx="82" ry="11" fill="#140B06" opacity="0.6" filter="url(#fd-blur)" />
      <ellipse cx="304" cy="392" rx="52" ry="9" fill="#140B06" opacity="0.55" filter="url(#fd-blur)" />

      {/* coffee bag */}
      <g>
        <path d="M124 170 L236 170 L244 384 C244 390 240 394 234 394 L126 394 C120 394 116 390 116 384 Z" fill="url(#fd-bag)" />
        <rect x="118" y="142" width="124" height="30" rx="6" fill="#4E3829" />
        <rect x="126" y="148" width="108" height="3" rx="1.5" fill="#F3CB98" opacity="0.3" />
        <path d="M126 172 L121 380" stroke="#FFF" strokeOpacity="0.08" strokeWidth="6" strokeLinecap="round" />
        <path d="M234 172 L240 380" stroke="#000" strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round" />
        <rect x="140" y="204" width="80" height="120" rx="8" fill="#F4E7D4" />
        <rect x="145" y="209" width="70" height="110" rx="5" fill="none" stroke="#C9A477" strokeOpacity="0.6" />
        <path d={STAR_PATH} transform="translate(174 216) scale(0.6)" fill="#8C6239" />
        <text x="180" y="256" textAnchor="middle" className="font-serif" fontSize="14" letterSpacing="2.6" fill="#2C1B12">
          COFFEE
        </text>
        <rect x="158" y="264" width="44" height="1" fill="#C9A477" />
        <text x="180" y="279" textAnchor="middle" fontSize="6.2" letterSpacing="1.8" fill="#8A6B4F">
          SLOW ROAST
        </text>
        <text x="180" y="293" textAnchor="middle" fontSize="5.6" letterSpacing="1.3" fill="#A2876C">
          DARK · 250 G
        </text>
      </g>

      {/* cup */}
      <g>
        <ellipse cx="304" cy="390" rx="48" ry="10" fill="#2A1911" />
        <ellipse cx="304" cy="388" rx="48" ry="9" fill="none" stroke="#F3CB98" strokeOpacity="0.25" />
        <path d="M338 340 C 362 340 362 370 338 370" fill="none" stroke="#3A2517" strokeWidth="9" strokeLinecap="round" />
        <path d="M266 328 L342 328 C 342 364 334 384 304 386 C 274 384 266 364 266 328 Z" fill="url(#fd-cup)" />
        <ellipse cx="304" cy="328" rx="38" ry="8" fill="#5E3F2B" />
        <ellipse cx="304" cy="329" rx="31" ry="5.6" fill="#9C5C2C" />
        <ellipse cx="300" cy="328" rx="17" ry="2.6" fill="#D9A46C" opacity="0.55" />
        <path d="M277 336 C 280 356 286 370 298 378" fill="none" stroke="#FFF" strokeOpacity="0.16" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* steam */}
      <g fill="none" stroke="#F8E2C6" strokeOpacity="0.42" strokeWidth="2.6" strokeLinecap="round">
        <path d="M294 310 C 283 292 305 282 294 260" />
        <path d="M314 306 C 305 292 322 282 314 266" strokeOpacity="0.3" />
      </g>

      {/* beans */}
      <g>
        {[
          [96, 424, -24],
          [130, 442, 12],
          [66, 452, 34],
          [256, 436, -12],
          [228, 458, 24],
          [338, 454, -32],
          [46, 486, 8],
          [300, 474, 18],
        ].map(([cx, cy, rot]) => (
          <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
            <ellipse rx="11" ry="7" fill="#3D2415" />
            <path d="M-8 0 C -3 -2.5 3 -2.5 8 0" fill="none" stroke="#C9986A" strokeOpacity="0.5" strokeWidth="1.3" />
          </g>
        ))}
      </g>

      <path d={STAR_PATH} transform="translate(316 152) scale(0.55)" fill="#FFE9CC" opacity="0.8" />
      <path d={STAR_PATH} transform="translate(84 208) scale(0.4)" fill="#FFE9CC" opacity="0.55" />
    </svg>
  );
}

/* --------------------------------- FASHION ------------------------------- */

function FashionArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="fa-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1D9BC" />
          <stop offset="48%" stopColor="#CBA784" />
          <stop offset="100%" stopColor="#7E6047" />
        </linearGradient>
        <radialGradient id="fa-light" cx="28%" cy="16%" r="64%">
          <stop offset="0%" stopColor="#FFF5E7" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFF5E7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fa-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A4805E" />
          <stop offset="100%" stopColor="#4C3727" />
        </linearGradient>
        <linearGradient id="fa-bag" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E7BE93" />
          <stop offset="50%" stopColor="#C08D60" />
          <stop offset="100%" stopColor="#8B6042" />
        </linearGradient>
        <linearGradient id="fa-flap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4B98D" />
          <stop offset="100%" stopColor="#B07E55" />
        </linearGradient>
        <linearGradient id="fa-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9E3C8" />
          <stop offset="50%" stopColor="#C9A477" />
          <stop offset="100%" stopColor="#8A6941" />
        </linearGradient>
        <filter id="fa-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#fa-bg)" />
      <rect width="400" height="500" fill="url(#fa-light)" />
      <circle cx="204" cy="212" r="128" fill="#FFF2DF" opacity="0.24" />
      <circle cx="204" cy="212" r="128" fill="none" stroke="#FFF6E9" strokeOpacity="0.4" />

      <rect y="392" width="400" height="108" fill="url(#fa-floor)" />
      <ellipse cx="200" cy="398" rx="154" ry="24" fill="#E3C4A1" opacity="0.35" />
      <ellipse cx="200" cy="398" rx="146" ry="18" fill="none" stroke="#F9E3C8" strokeOpacity="0.35" />
      <ellipse cx="200" cy="398" rx="98" ry="12" fill="#2B1C12" opacity="0.55" filter="url(#fa-blur)" />

      {/* handbag */}
      <g>
        {/* handle */}
        <path d="M156 262 C 156 164 244 164 244 262" fill="none" stroke="#9A6C48" strokeWidth="15" strokeLinecap="round" />
        <path d="M160 262 C 160 172 240 172 240 262" fill="none" stroke="#E6C096" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
        {/* body */}
        <path
          d="M132 258 L268 258 C276 258 282 264 283 272 L294 384 C295 393 288 398 279 398 L121 398 C112 398 105 393 106 384 L117 272 C118 264 124 258 132 258 Z"
          fill="url(#fa-bag)"
        />
        {/* side shading */}
        <path d="M262 262 L282 386" stroke="#5B3D27" strokeOpacity="0.28" strokeWidth="14" strokeLinecap="round" />
        <path d="M124 276 L114 384" stroke="#FFF2DF" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
        {/* flap */}
        <path
          d="M132 258 L268 258 C276 258 282 264 283 272 L288 314 C 262 332 228 340 200 340 C 172 340 138 332 112 314 L117 272 C118 264 124 258 132 258 Z"
          fill="url(#fa-flap)"
        />
        <path d="M112 314 C 138 332 172 340 200 340 C 228 340 262 332 288 314" fill="none" stroke="#5B3D27" strokeOpacity="0.3" strokeWidth="2" />
        <path
          d="M124 306 C 148 320 174 328 200 328 C 226 328 252 320 276 306"
          fill="none"
          stroke="#F8E2C6"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        {/* clasp */}
        <rect x="186" y="310" width="28" height="22" rx="6" fill="url(#fa-gold)" />
        <rect x="191" y="315" width="18" height="12" rx="3" fill="none" stroke="#5B3F27" strokeOpacity="0.5" />
        <rect x="190" y="313" width="10" height="2" rx="1" fill="#FFF6E9" opacity="0.6" />
      </g>

      <path d={STAR_PATH} transform="translate(94 136) scale(0.6)" fill="#FFF8EC" opacity="0.85" />
      <path d={STAR_PATH} transform="translate(312 162) scale(0.46)" fill="#FFF8EC" opacity="0.7" />
      <path d={STAR_PATH} transform="translate(326 336) scale(0.36)" fill="#FFF8EC" opacity="0.6" />
    </svg>
  );
}
