"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { siteImages } from "@/config/site";
import type { PortfolioItem } from "@/config/portfolio";
import { PortfolioPlaceholder } from "@/components/placeholders/PortfolioArt";
import { cn } from "@/lib/cn";

type PortfolioCardProps = {
  item: PortfolioItem;
  /** True when the real thumbnail exists in /public/images. */
  imageAvailable: boolean;
  /** Called when a card with a real video URL is activated. */
  onPlay: (item: PortfolioItem) => void;
};

const CARD_SHELL =
  "group relative block aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-white/[0.07] bg-card text-left shadow-[0_22px_50px_-30px_rgba(0,0,0,0.95)] transition-[border-color,box-shadow] duration-700 ease-lux hover:border-gold/45 hover:shadow-[0_26px_56px_-28px_rgba(0,0,0,0.95)] sm:aspect-[1.06/1] xl:rounded-[14px]";

/**
 * Editorial portfolio card.
 * - With `videoUrl`: renders as a button that opens the accessible video modal.
 * - Without `videoUrl`: renders as a non-interactive concept preview (no fake play affordance).
 */
export function PortfolioCard({ item, imageAvailable, onPlay }: PortfolioCardProps) {
  const image = siteImages[item.imageKey];
  const isPlayable = Boolean(item.videoUrl);

  const media = (
    <div className="absolute inset-0">
      {imageAvailable ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="lazy"
          sizes="(min-width: 960px) 19vw, (min-width: 640px) 31vw, 46vw"
          className="object-cover object-center transition-transform duration-[1100ms] ease-lux group-hover:scale-[1.055]"
        />
      ) : (
        <div className="absolute inset-0 transition-transform duration-[1100ms] ease-lux group-hover:scale-[1.055]">
          <PortfolioPlaceholder id={item.id} alt={image.alt} />
        </div>
      )}
    </div>
  );

  const overlay = (
    <>
      {/* Soft bottom-only fade keeps the image bright like the template. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.18)_34%,rgba(0,0,0,0)_62%)]"
      />

      {/* Bottom-left category caption — plain editorial label, no pill chrome. */}
      <div className="absolute inset-x-0 bottom-0 flex items-center p-3 lg:p-3.5">
        <span className="inline-flex max-w-full items-center gap-1.5 text-[10px] font-medium leading-none tracking-[0.025em] text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)] transition-colors duration-500 ease-lux group-hover:text-gold-light xl:text-[11px]">
          <Play
            aria-hidden="true"
            className="h-[9px] w-[9px] shrink-0 fill-current"
            strokeWidth={0}
          />
          <span className="truncate">{item.category}</span>
        </span>
      </div>
    </>
  );

  if (isPlayable) {
    return (
      <button
        type="button"
        onClick={() => onPlay(item)}
        aria-label={`Play ${item.title} — ${item.category} sample video`}
        aria-haspopup="dialog"
        className={cn(
          CARD_SHELL,
          "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        )}
      >
        {media}
        {overlay}
      </button>
    );
  }

  return (
    <article className={cn(CARD_SHELL, "cursor-default")}>
      {/* Title + description stay in the document for SEO / screen readers
          while the card face matches the template (image + category label). */}
      <h3 className="sr-only">
        {item.title} — {item.category}
      </h3>
      <p className="sr-only">{item.description}</p>
      {media}
      {overlay}
    </article>
  );
}
