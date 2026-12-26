import { Bookmark, Heart, MessageCircle, Music2, Play, Send } from "lucide-react";

type PhonePlaceholderProps = {
  alt: string;
};

const STAR_PATH =
  "M12 0c.72 6.6 4.5 10.68 11.4 11.4-6.9.72-10.68 4.8-11.4 11.4-.72-6.6-4.5-10.68-11.4-11.4C7.5 11.28 11.28 7.2 12 .6Z";

/**
 * Original placeholder artwork shown until /images/services-phone.webp exists.
 * A CSS phone mockup with a stylised AI UGC video frame and social UI.
 */
export function PhonePlaceholder({ alt }: PhonePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${alt} (placeholder artwork)`}
      data-placeholder="services-phone.webp"
      className="relative flex h-full w-full items-center justify-center"
    >
      {/* Halo */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[42%] aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,164,119,0.34)_0%,rgba(201,164,119,0.10)_42%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[42%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/40"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[42%] aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15"
      />

      {/* Plinth */}
      <div aria-hidden="true" className="absolute bottom-[3%] left-1/2 w-[68%] -translate-x-1/2">
        <div className="relative h-[64px] rounded-[1.4rem] bg-[linear-gradient(180deg,#4A382A_0%,#2A1F17_38%,#140F0B_100%)] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.85)] sm:h-[88px]">
          <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <div className="absolute inset-x-10 top-[10px] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        <div className="mx-auto mt-3 h-5 w-[64%] rounded-full bg-black/70 blur-xl" />
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-[12%] left-1/2 h-[10%] w-[60%] -translate-x-1/2 rounded-full bg-black/70 blur-2xl"
      />

      {/* Phone */}
      <div className="relative z-10 w-[51%] max-w-[238px] -rotate-[5deg] pb-[7%]">
        <div className="relative rounded-[2.4rem] border border-white/10 bg-[linear-gradient(180deg,#54453A_0%,#2A211A_28%,#14100D_100%)] p-[5.5%] shadow-[0_50px_90px_-28px_rgba(0,0,0,0.95),0_0_90px_-24px_rgba(201,164,119,0.4)]">
          {/* Side buttons */}
          <span aria-hidden="true" className="absolute -left-[3px] top-[20%] h-[8%] w-[4px] rounded-l bg-[#3A2E25]" />
          <span aria-hidden="true" className="absolute -left-[3px] top-[31%] h-[11%] w-[4px] rounded-l bg-[#3A2E25]" />
          <span aria-hidden="true" className="absolute -right-[3px] top-[26%] h-[13%] w-[4px] rounded-r bg-[#2E241D]" />

          {/* Screen */}
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.85rem] bg-[#181008]">
            <svg
              viewBox="0 0 180 380"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <radialGradient id="ph-bg" cx="50%" cy="30%" r="85%">
                  <stop offset="0%" stopColor="#7B5331" />
                  <stop offset="45%" stopColor="#3B2517" />
                  <stop offset="100%" stopColor="#150E0A" />
                </radialGradient>
                <radialGradient id="ph-halo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E8C49C" stopOpacity="0.55" />
                  <stop offset="55%" stopColor="#C9A477" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#C9A477" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ph-glass" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F8EBDC" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#E1C5A4" stopOpacity="0.6" />
                  <stop offset="72%" stopColor="#9A7657" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#E8C49C" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="ph-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F8E2C6" />
                  <stop offset="50%" stopColor="#C9A477" />
                  <stop offset="100%" stopColor="#84633F" />
                </linearGradient>
                <linearGradient id="ph-liquid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F0CDA4" />
                  <stop offset="100%" stopColor="#A2764E" />
                </linearGradient>
              </defs>

              <rect width="180" height="380" fill="url(#ph-bg)" />
              <circle cx="90" cy="152" r="92" fill="url(#ph-halo)" />
              <circle cx="90" cy="152" r="74" fill="none" stroke="#E8C49C" strokeOpacity="0.5" />
              <circle cx="90" cy="152" r="64" fill="none" stroke="#C9A477" strokeOpacity="0.22" />
              <circle cx="30" cy="86" r="14" fill="#E8C49C" opacity="0.18" />
              <circle cx="152" cy="220" r="18" fill="#C9A477" opacity="0.14" />

              {/* Serum bottle */}
              <rect x="79" y="76" width="22" height="34" rx="11" fill="url(#ph-gold)" />
              <rect x="73" y="108" width="34" height="20" rx="5" fill="url(#ph-gold)" />
              <rect x="73" y="124" width="34" height="3" fill="#5E4429" opacity="0.5" />
              <rect x="81" y="127" width="18" height="18" fill="url(#ph-glass)" />
              <path
                d="M80 142 L71 150 C66 154 63 160 63 168 L63 276 C63 286 71 294 81 294 L99 294 C109 294 117 286 117 276 L117 168 C117 160 114 154 109 150 L100 142 Z"
                fill="url(#ph-glass)"
                stroke="#FFF3E2"
                strokeOpacity="0.35"
              />
              <rect x="67" y="198" width="46" height="93" rx="10" fill="url(#ph-liquid)" opacity="0.85" />
              <ellipse cx="90" cy="198" rx="23" ry="3" fill="#F8E2C6" opacity="0.6" />
              <rect x="68" y="170" width="4" height="110" rx="2" fill="#FFF7EC" opacity="0.5" />
              <rect x="70" y="212" width="40" height="54" rx="5" fill="#F5EADC" />
              <rect x="73" y="215" width="34" height="48" rx="3.5" fill="none" stroke="#C9A477" strokeOpacity="0.6" />
              <path d={STAR_PATH} transform="translate(84.5 219) scale(0.46)" fill="#B58A5C" />
              <text x="90" y="243" textAnchor="middle" className="font-serif" fontSize="8.5" letterSpacing="1.6" fill="#33251B">
                SERUM
              </text>
              <rect x="79" y="248" width="22" height="1" fill="#C9A477" />
              <text x="90" y="257" textAnchor="middle" fontSize="4.6" letterSpacing="1.2" fill="#8B6F55">
                NO. 05
              </text>
              <ellipse cx="90" cy="295" rx="28" ry="4" fill="#000" opacity="0.5" />

              {/* Bottom legibility fade */}
              <defs>
                <linearGradient id="ph-fade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D0A08" stopOpacity="0" />
                  <stop offset="100%" stopColor="#0D0A08" stopOpacity="0.82" />
                </linearGradient>
              </defs>
              <rect y="250" width="180" height="130" fill="url(#ph-fade)" />

              <path d={STAR_PATH} transform="translate(134 118) scale(0.34)" fill="#FFF4E5" opacity="0.8" />
              <path d={STAR_PATH} transform="translate(40 186) scale(0.26)" fill="#FFF4E5" opacity="0.6" />
            </svg>

            {/* Dynamic island */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[2.2%] h-[3.1%] w-[30%] -translate-x-1/2 rounded-full bg-black/90"
            />

            {/* Ad label */}
            <div className="absolute left-[6%] top-[7.5%] inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/35 px-2 py-[3px] text-[7px] font-semibold uppercase tracking-[0.18em] text-cream/90 backdrop-blur-sm">
              <Play aria-hidden="true" className="h-2 w-2 fill-current" strokeWidth={0} />
              Ad
            </div>

            {/* Action rail */}
            <div aria-hidden="true" className="absolute bottom-[21%] right-[5%] flex flex-col items-center gap-[11px] text-white/90">
              <Heart className="h-[13px] w-[13px]" strokeWidth={1.75} />
              <MessageCircle className="h-[13px] w-[13px]" strokeWidth={1.75} />
              <Send className="h-[13px] w-[13px]" strokeWidth={1.75} />
              <Bookmark className="h-[13px] w-[13px]" strokeWidth={1.75} />
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-white/30 bg-black/40">
                <Music2 className="h-[10px] w-[10px]" strokeWidth={1.75} />
              </span>
            </div>

            {/* Caption skeleton */}
            <div aria-hidden="true" className="absolute inset-x-[6%] bottom-[5.5%]">
              <div className="flex items-center gap-1.5">
                <span className="h-[15px] w-[15px] shrink-0 rounded-full border border-gold/70 bg-[linear-gradient(135deg,#E8C49C,#8B6647)]" />
                <span className="text-[7.5px] font-semibold tracking-[0.08em] text-white/95">byareesha</span>
                <span className="rounded-[2px] border border-white/40 px-1 text-[5.5px] uppercase tracking-wider text-white/80">
                  Ad
                </span>
              </div>
              <div className="mt-2 h-[4px] w-[76%] rounded-full bg-white/70" />
              <div className="mt-1.5 h-[4px] w-[52%] rounded-full bg-white/35" />
              <div className="mt-3 h-[2px] w-full rounded-full bg-white/25">
                <div className="h-full w-[42%] rounded-full bg-[#E8C49C]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="absolute bottom-[1%] right-[3%] text-[9px] uppercase tracking-[0.26em] text-sand/45">
        services-phone.webp
      </span>
    </div>
  );
}
