"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChartColumn, Gem, Play, Zap } from "lucide-react";
import { siteConfig, siteImages } from "@/config/site";
import type { AssetAvailability } from "@/lib/assets";
import { LuxLink } from "@/components/ui/LuxLink";
import { BrandMark } from "@/components/ui/BrandMark";
import { VideoModal, type ModalVideo } from "@/components/VideoModal";
import { cn } from "@/lib/cn";
import {
  lineRevealVariants,
  revealVariants,
  staggerVariants,
} from "@/lib/motion";

const STAT_ICONS = {
  zap: Zap,
  chart: ChartColumn,
  gem: Gem,
} as const;

type HeroProps = {
  images: AssetAvailability;
};

export function Hero({ images }: HeroProps) {
  const section = siteConfig.hero;
  const reduceMotion = useReducedMotion() ?? false;
  const hasBackground = images.heroBackground;
  const [showreelOpen, setShowreelOpen] = useState(false);

  const showreel: ModalVideo | null = section.videoUrl
    ? {
        src: section.videoUrl,
        title: `${siteConfig.brand.shortName} Showreel`,
        category: "AI UGC Showreel",
        aspect: "landscape",
      }
    : null;

  /**
   * Template showreel button: opens the video lightbox when `hero.videoUrl`
   * is configured, otherwise falls through to the portfolio (see config).
   */
  const handlePlay = () => {
    if (showreel) {
      setShowreelOpen(true);
      return;
    }
    document
      .getElementById("portfolio")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const playLabel = showreel
    ? `Play the ${siteConfig.brand.shortName} showreel`
    : "Explore the selected AI UGC ads";

  const renderPlayButton = (positionClass: string, sizeClass: string) => (
    <button
      type="button"
      onClick={handlePlay}
      aria-label={playLabel}
      className={cn(
        "group pointer-events-auto absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/45 bg-black/25 text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.65)] backdrop-blur-md transition-[transform,border-color,background-color,scale] duration-500 ease-lux hover:scale-105 hover:border-gold-light/80 hover:bg-black/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-transparent",
        sizeClass,
        positionClass,
      )}
    >
      <Play
        aria-hidden="true"
        className="ml-0.5 h-[18px] w-[18px] fill-current transition-transform duration-500 ease-lux group-hover:scale-110"
        strokeWidth={0}
      />
    </button>
  );

  const containerVariants: Variants = staggerVariants(reduceMotion ? 0 : 0.09, 0.08);
  const fadeUp: Variants = revealVariants(reduceMotion, 20, 0.8);
  const lineReveal: Variants = lineRevealVariants(reduceMotion);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink"
    >
      {/* Desktop: full-bleed editorial backdrop, exactly like the reference. */}
      {hasBackground ? (
        <div aria-hidden="true" className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
          <Image
            src={siteImages.heroBackground.src}
            alt={siteImages.heroCreator.alt}
            fill
            priority
            sizes="100vw"
            quality={90}
            style={{
              maskImage: "linear-gradient(to right, transparent 24%, black 60%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 24%, black 60%)",
            }}
            className="pointer-events-none object-cover object-[58%_35%]"
          />
          {/* Left-to-right blend so the copy sits on solid ink while the creator stays clear. */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0c0b0a_0%,rgba(12,11,10,0.97)_17%,rgba(12,11,10,0.9)_33%,rgba(12,11,10,0.6)_49%,rgba(12,11,10,0.14)_67%,rgba(12,11,10,0)_82%)]" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/85 to-transparent" />
          <div className="grain opacity-50" />
        </div>
      ) : null}

      {hasBackground
        ? renderPlayButton(
            "left-[67.5%] top-[57.5%] hidden lg:flex",
            "h-[58px] w-[58px] xl:h-[66px] xl:w-[66px]",
          )
        : null}

      <div className="shell relative">
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="relative z-10 flex flex-col justify-center pb-12 pt-28 sm:pb-14 lg:min-h-[clamp(660px,86svh,920px)] lg:py-24"
        >
          <div className="w-full max-w-[610px]">
            {/* Creator badge */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md"
            >
              <BrandMark className="h-3 w-3 text-gold-light" />
              <span className="text-[10.5px] font-medium uppercase leading-none tracking-[0.13em] text-cream/90">
                {section.badge}
              </span>
            </motion.div>

            <h1
              id="hero-heading"
              className="mt-5 font-serif text-[length:clamp(2.35rem,11.2vw,3.5rem)] font-medium leading-[0.98] tracking-[-0.022em] text-cream sm:mt-6 sm:text-[length:clamp(3.2rem,5.2vw,4.65rem)]"
            >
              {section.titleLines.map((line) => (
                <span
                  key={line.text}
                  className="-mb-[0.1em] block overflow-hidden pb-[0.1em] pr-[0.06em]"
                >
                  <motion.span
                    variants={lineReveal}
                    className={cn(
                      "block whitespace-nowrap will-change-transform",
                      line.accent &&
                        "text-gold-gradient pr-[0.05em] font-normal italic",
                    )}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[27rem] text-[15px] leading-[1.55] text-cream/85 sm:mt-6 sm:text-[16px] xl:text-[17px]"
            >
              {section.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
            >
              <LuxLink
                href={section.primaryCta.href}
                size="lg"
                icon={<Play className="h-3 w-3 fill-current" strokeWidth={0} />}
              >
                {section.primaryCta.label}
              </LuxLink>
              <LuxLink href={section.secondaryCta.href} variant="outline" size="lg">
                {section.secondaryCta.label}
              </LuxLink>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              aria-label="Creator highlights"
              className="mt-8 flex flex-wrap items-start gap-y-3 sm:mt-10"
            >
              {section.stats.map((stat, index) => {
                const Icon = STAT_ICONS[stat.icon];
                return (
                  <li
                    key={stat.label}
                    className={cn(
                      "flex items-center gap-2.5 pr-4 sm:pr-6",
                      index > 0 && "border-l border-white/15 pl-4 sm:pl-6 xl:pr-7",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-[17px] w-[17px] shrink-0 text-gold-light sm:h-[18px] sm:w-[18px]"
                      strokeWidth={1.7}
                    />
                    <span className="flex flex-col">
                      <span className="text-[17px] font-semibold leading-none tracking-[-0.01em] text-cream sm:text-[19px] xl:text-[20px]">
                        {stat.value}
                      </span>
                      <span className="mt-[5px] text-[9.5px] font-medium leading-[1.2] tracking-[0.02em] text-cream/60 sm:text-[10.5px]">
                        {stat.label}
                      </span>
                    </span>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* Mobile / tablet hero visual — native 16:10 crop, no awkward tall cropping. */}
          {hasBackground ? (
            <motion.div
              variants={fadeUp}
              className="relative mt-9 w-full overflow-hidden rounded-[18px] border border-white/10 bg-card shadow-[0_28px_70px_-36px_rgba(0,0,0,0.95)] lg:hidden"
            >
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                <Image
                  src={siteImages.heroBackground.src}
                  alt={siteImages.heroCreator.alt}
                  fill
                  priority
                  sizes="100vw"
                  quality={90}
                  className="object-cover object-[62%_35%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
                />
                {renderPlayButton(
                  "left-[68%] top-[54%] flex",
                  "h-[52px] w-[52px]",
                )}
              </div>
            </motion.div>
          ) : null}
        </motion.div>
      </div>

      {showreel ? (
        <VideoModal
          open={showreelOpen}
          onClose={() => setShowreelOpen(false)}
          video={showreel}
        />
      ) : null}
    </section>
  );
}
