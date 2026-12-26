import type { SiteImageKey } from "./site";

export type PortfolioAspect = "portrait" | "landscape";

export type PortfolioItem = {
  id: string;
  /** Small gold label shown at the bottom of the card. */
  category: string;
  /** Editorial concept title shown under the category. */
  title: string;
  /** One-line description used for accessible labels and the video modal. */
  description: string;
  /** Key of the thumbnail in `siteImages` (src/config/site.ts). */
  imageKey: SiteImageKey;
  /**
   * Direct video URL (MP4 / WebM). Leave undefined to show the item as a
   * non-playable concept preview. When supplied, the card becomes playable and
   * opens in the accessible video modal.
   */
  videoUrl?: string;
  /** Orientation of the video inside the modal. Defaults to "portrait" (9:16). */
  videoAspect?: PortfolioAspect;
  /** True until real, paid client work replaces the concept sample. */
  isConcept: boolean;
};

/**
 * Portfolio samples.
 *
 * The first hero highlight ("5+ Sample Ads") is derived from this list length,
 * so the number on screen always matches the samples actually published here.
 *
 * To make a card playable, add `videoUrl` (and optionally `videoAspect`) and
 * drop the matching thumbnail into /public/images.
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: "skincare",
    category: "Skincare",
    title: "The Glow Ritual",
    description:
      "A serum-led skincare spot built around soft light, glass skin and one satisfying drop.",
    imageKey: "sampleSkincare",
    isConcept: true,
    // videoUrl: "https://your-cdn.example/skincare-ugc.mp4",
    // videoAspect: "portrait",
  },
  {
    id: "fragrance",
    category: "Fragrance",
    title: "Golden Hour",
    description:
      "A warm, slow-burn fragrance story — petals, amber light and one signature spritz.",
    imageKey: "sampleFragrance",
    isConcept: true,
  },
  {
    id: "wellness",
    category: "Wellness",
    title: "The Daily Reset",
    description:
      "A calm, credible wellness ad that turns a daily supplement into a small ritual worth keeping.",
    imageKey: "sampleWellness",
    isConcept: true,
  },
  {
    id: "food",
    category: "Food & Beverage",
    title: "Slow Mornings",
    description:
      "A coffee ritual told through steam, texture and the kind of morning people want to share.",
    imageKey: "sampleFood",
    isConcept: true,
  },
  {
    id: "fashion",
    category: "Fashion",
    title: "Quiet Luxe",
    description:
      "A structured bag, warm neutrals and an unhurried styling moment built for the feed.",
    imageKey: "sampleFashion",
    isConcept: true,
  },
];
