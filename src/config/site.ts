import { portfolioItems } from "./portfolio";

/* -------------------------------------------------------------------------- */
/*  IMAGES — single source of truth for every local image path                */
/* -------------------------------------------------------------------------- */

/**
 * Drop the real files into /public/images using these exact names.
 * Availability is detected automatically at build time
 * (see src/lib/assets.ts) — missing images render original, on-brand
 * placeholder artwork instead of broken images.
 */
export const siteImages = {
  heroBackground: {
    src: "/images/hero-background.webp",
    alt: "",
  },
  heroCreator: {
    src: "/images/hero-creator.webp",
    alt: "AI UGC creator holding a gold-capped skincare serum bottle in warm studio light",
  },
  sampleSkincare: {
    src: "/images/sample-skincare.webp",
    alt: "Skincare concept sample — a frosted serum bottle and cream jar on a warm beige set",
  },
  sampleFragrance: {
    src: "/images/sample-fragrance.webp",
    alt: "Fragrance concept sample — an amber perfume bottle with a gold cap on a dusty rose set",
  },
  sampleWellness: {
    src: "/images/sample-wellness.webp",
    alt: "Wellness concept sample — a white supplement jar with a gold lid on a cool sage-blue set",
  },
  sampleFood: {
    src: "/images/sample-food.webp",
    alt: "Food and beverage concept sample — a matte coffee bag and steaming cup on a warm amber counter",
  },
  sampleFashion: {
    src: "/images/sample-fashion.webp",
    alt: "Fashion concept sample — a structured tan leather handbag with gold hardware on a champagne set",
  },
  servicesPhone: {
    src: "/images/services-phone.webp",
    alt: "Smartphone displaying an AI UGC creator skincare video ad",
  },
  ctaBackground: {
    src: "/images/cta-background.webp",
    alt: "",
  },
  creatorAvatar: {
    src: "/images/creator-avatar.webp",
    alt: "Portrait of the AI UGC creator behind By Areesha",
  },
  testimonialAvatar1: {
    src: "/images/testimonial-avatar-1.webp",
    alt: "Sarah Mitchell, founder of a beauty brand",
  },
  testimonialAvatar2: {
    src: "/images/testimonial-avatar-2.webp",
    alt: "James Carter, e-commerce brand owner",
  },
  testimonialAvatar3: {
    src: "/images/testimonial-avatar-3.webp",
    alt: "Emma Wilson, lifestyle brand creator",
  },
} as const;

export type SiteImageKey = keyof typeof siteImages;

/* -------------------------------------------------------------------------- */
/*  TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export type NavItem = { label: string; href: string };
export type StatIconKey = "zap" | "chart" | "gem";
export type ServiceIconKey = "bag" | "user" | "package" | "play" | "sparkles";

export type HeroStat = {
  value: string;
  label: string;
  icon: StatIconKey;
};

export type Service = {
  title: string;
  icon: ServiceIconKey;
};

export type Testimonial = {
  /** Client quote, shown without surrounding quotation marks. */
  quote: string;
  name: string;
  role: string;
  /** Key of the avatar thumbnail in `siteImages`. */
  avatarKey: SiteImageKey;
  /** Star rating out of 5. */
  rating: number;
};

/* -------------------------------------------------------------------------- */
/*  SITE CONFIG — edit brand, copy, links and sections here                    */
/* -------------------------------------------------------------------------- */

export const siteConfig = {
  /* ----------------------------- Brand & SEO ----------------------------- */
  brand: {
    /** Final personal creator brand identity — single source for every visible brand mark. */
    name: "BY AREESHA",
    shortName: "By Areesha",
    monogram: "BA",
    /** Supporting brand descriptor — used in metadata and the social share card. */
    role: "AI UGC · CREATIVE CONTENT",
    tagline: "Creativity, beautifully brought to life.",
  },

  seo: {
    /** Replace with the production domain once deployed on Vercel. */
    url: "https://byareesha.example",
    title: "BY AREESHA — AI UGC Creator | AI-Generated Video Ads That Feel Real",
    description:
      "AI UGC ads that feel real and drive results. BY AREESHA creates sophisticated, high-converting AI-generated UGC video ads and creative content for skincare, fragrance, wellness, food and fashion brands.",
    keywords: [
      "AI UGC creator",
      "AI UGC ads",
      "AI generated video ads",
      "UGC video ads",
      "AI spokesperson videos",
      "product video creatives",
      "short-form video ads",
      "by areesha",
      "AI creative content",
    ],
  },

  /* ------------------------------- Contact ------------------------------- */
  contact: {
    /**
     * Placeholder address on the reserved `.example` domain.
     * Replace with the real inbox before launch.
     */
    email: "hello@byareesha.example",
    subject: "AI UGC Video Ad Project",
  },

  /* -------------------------------- Social ------------------------------- */
  /**
   * Placeholder links pointing to the platform home pages — replace `href`
   * with the real profile URLs. No real accounts are implied.
   */
  social: {
    youtube: { label: "YouTube", href: "https://www.youtube.com/" },
    instagram: { label: "Instagram", href: "https://www.instagram.com/" },
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/" },
    tiktok: { label: "TikTok", href: "https://www.tiktok.com/" },
  },

  /* ------------------------------ Navigation ----------------------------- */
  nav: [
    { label: "Home", href: "#home" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  /* --------------------------------- Hero -------------------------------- */
  hero: {
    badge: "AI UGC Creator",
    titleLines: [
      { text: "AI UGC Ads", accent: false },
      { text: "That Feel Real.", accent: false },
      { text: "And Drive Results.", accent: true },
    ],
    description:
      "Create engaging, realistic and high-converting video ads for your brand with the power of AI.",
    primaryCta: { label: "View My Portfolio", href: "#portfolio" },
    secondaryCta: { label: "Get in Touch", href: "#contact" },
    /**
     * Editable highlights. The first value is derived from the number of
     * samples actually listed in src/config/portfolio.ts so it never claims
     * more work than exists.
     */
    stats: [
      { value: `${portfolioItems.length}+`, label: "Sample Ads", icon: "zap" },
      { value: "100%", label: "AI Powered", icon: "chart" },
      { value: "Endless", label: "Creative Possibilities", icon: "gem" },
    ] satisfies HeroStat[],
    /**
     * Optional hero commercial (MP4 / WebM). When set, clicking the hero play
     * icon cross-fades the still into muted inline playback inside the same
     * hero image container (desktop backdrop and mobile panel). When empty or
     * if playback fails, the button scrolls to the portfolio.
     */
    videoUrl: "/images/hero-video.mp4",
    imageChip: "Concept Preview",
  },

  /* ------------------------------- Portfolio ----------------------------- */
  portfolioSection: {
    label: "My Portfolio",
    title: "Selected AI UGC Ads",
    description:
      "A curated set of concept samples — a first look at how your product could look, sound and feel in motion.",
    explore: { label: "Explore More", href: "#contact" },
    disclaimer:
      "Every piece above is a self-created concept sample, not paid client work — a preview of style, pacing and creative range.",
    conceptTag: "Concept",
    watchLabel: "Watch",
  },

  /* -------------------------------- Services ----------------------------- */
  servicesSection: {
    label: "What I Offer",
    title: "Premium AI UGC Services",
    description:
      "From concept to conversion — get scroll-stopping video ads that showcase your product beautifully.",
    items: [
      { title: "AI UGC Product Ads", icon: "bag" },
      { title: "AI Spokesperson Videos", icon: "user" },
      { title: "Product Demonstrations", icon: "package" },
      { title: "Short-Form Social Media Ads", icon: "play" },
      { title: "Multiple Creative Variations", icon: "sparkles" },
    ] satisfies Service[],
    cta: { label: "Let's Create Together", href: "#contact" },
  },

  /* -------------------------------- Approach ----------------------------- */
  whySection: {
    label: "Why Work With Me",
    titleLead: "Your Vision.",
    titleAccent: "My Creativity.",
    description:
      "I combine the power of AI with creative storytelling to deliver video ads that connect, engage and convert.",
    benefits: [
      "High-Quality, Realistic Videos",
      "Fast Delivery",
      "Multiple Creative Variations",
      "Client-Focused Approach",
    ],
    approach: {
      label: "The Creative Approach",
      titleLead: "Creative",
      titleAccent: "Approach",
      description:
        "Every creative is developed around your brand's product, audience, messaging and visual identity — so each video feels native to your feed, never generic.",
      pillars: [
        { index: "01", name: "Product", text: "What makes it worth a second look." },
        { index: "02", name: "Audience", text: "Who you're speaking to, and where they scroll." },
        { index: "03", name: "Messaging", text: "The one idea each video should land." },
        { index: "04", name: "Visual Identity", text: "The tone, palette and pacing that feel like you." },
      ],
      signature: { name: "By Areesha", role: "AI UGC Creator" },
    },
  },

  /* ------------------------------ Testimonials --------------------------- */
  testimonialsSection: {
    label: "Client Love",
    title: "What Clients Say",
    items: [
      {
        quote:
          "Absolutely amazing work! The video was so natural and engaging. Highly recommended!",
        name: "Sarah Mitchell",
        role: "Founder, Beauty Brand",
        avatarKey: "testimonialAvatar1",
        rating: 5,
      },
      {
        quote:
          "Incredible quality and super fast delivery. The ads performed really well for our product.",
        name: "James Carter",
        role: "E-commerce Brand",
        avatarKey: "testimonialAvatar2",
        rating: 5,
      },
      {
        quote:
          "A true professional! Creative, reliable and easy to work with.",
        name: "Emma Wilson",
        role: "Lifestyle Brand",
        avatarKey: "testimonialAvatar3",
        rating: 5,
      },
    ] satisfies Testimonial[],
  },

  /* ------------------------------- Final CTA ----------------------------- */
  ctaSection: {
    label: "Start a Project",
    titleLine1: "Ready to Create Your Next",
    titleLine2Lead: "High-Converting",
    titleLine2Rest: "Video Ad?",
    description: "Let's bring your brand to life with AI UGC.",
    buttonLabel: "Contact Me",
  },

  /* --------------------------------- Footer ------------------------------ */
  footer: {
    blurb: "AI-generated UGC ads and product video creatives for brands that want to feel real.",
    note: "All portfolio pieces are self-created concept samples.",
    backToTop: "Back to top",
  },
} as const;

/** Pre-filled mailto link for every contact CTA. */
export const contactMailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
  siteConfig.contact.subject,
)}`;
