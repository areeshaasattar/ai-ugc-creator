/**
 * Original fluid champagne-silk placeholder for the final CTA banner.
 * Shown until /images/cta-background.webp is supplied.
 */
export function SilkPlaceholder() {
  return (
    <div aria-hidden="true" data-placeholder="cta-background.webp" className="absolute inset-0">
      <svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id="silk-a" x1="0" y1="0" x2="1" y2="0.25">
            <stop offset="0%" stopColor="#C9A477" stopOpacity="0" />
            <stop offset="22%" stopColor="#E8C49C" stopOpacity="0.42" />
            <stop offset="46%" stopColor="#9C7248" stopOpacity="0.3" />
            <stop offset="68%" stopColor="#E8C49C" stopOpacity="0.52" />
            <stop offset="86%" stopColor="#B58A5C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#C9A477" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silk-b" x1="0" y1="0" x2="1" y2="0.1">
            <stop offset="0%" stopColor="#8A623E" stopOpacity="0" />
            <stop offset="28%" stopColor="#D9B48A" stopOpacity="0.36" />
            <stop offset="56%" stopColor="#F3D5B1" stopOpacity="0.5" />
            <stop offset="82%" stopColor="#A67C52" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C9A477" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silk-hi" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F8E2C6" stopOpacity="0" />
            <stop offset="30%" stopColor="#F8E2C6" stopOpacity="0.85" />
            <stop offset="62%" stopColor="#E8C49C" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#E8C49C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silk-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F0C09" stopOpacity="0" />
            <stop offset="100%" stopColor="#0F0C09" stopOpacity="0.72" />
          </linearGradient>
          <radialGradient id="silk-orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8C49C" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#C9A477" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#C9A477" stopOpacity="0" />
          </radialGradient>
          <filter id="silk-soft" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        {/* warm ambient light */}
        <ellipse cx="860" cy="120" rx="360" ry="150" fill="url(#silk-orb)" />
        <ellipse cx="1120" cy="360" rx="300" ry="170" fill="url(#silk-orb)" opacity="0.7" />

        {/* upper silk ribbon */}
        <path
          d="M-60 250 C 140 120 300 70 520 120 C 700 162 820 290 1000 250 C 1100 226 1180 160 1260 110 L1260 470 L-60 470 Z"
          fill="url(#silk-a)"
          opacity="0.9"
          filter="url(#silk-soft)"
        />
        <path
          d="M-60 250 C 140 120 300 70 520 120 C 700 162 820 290 1000 250 C 1100 226 1180 160 1260 110"
          fill="none"
          stroke="url(#silk-hi)"
          strokeWidth="2.5"
          opacity="0.85"
        />

        {/* fold shadow */}
        <path
          d="M300 150 C 420 170 500 230 620 300 C 760 380 900 300 1040 260 C 1120 238 1190 190 1260 150 L1260 200 C 1180 250 1100 292 1010 312 C 880 340 760 400 600 340 C 480 294 380 210 300 150 Z"
          fill="#0F0C09"
          opacity="0.4"
        />

        {/* lower silk ribbon */}
        <path
          d="M-60 424 C 160 334 320 262 540 302 C 720 334 840 432 1020 392 C 1110 372 1180 322 1260 292 L1260 470 L-60 470 Z"
          fill="url(#silk-b)"
          opacity="0.8"
          filter="url(#silk-soft)"
        />
        <path
          d="M-60 424 C 160 334 320 262 540 302 C 720 334 840 432 1020 392 C 1110 372 1180 322 1260 292"
          fill="none"
          stroke="url(#silk-hi)"
          strokeWidth="1.6"
          opacity="0.55"
        />

        <rect y="220" width="1200" height="240" fill="url(#silk-shade)" />
      </svg>
    </div>
  );
}
