"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig, siteImages } from "@/config/site";
import { portfolioItems, type PortfolioItem } from "@/config/portfolio";
import type { AssetAvailability } from "@/lib/assets";
import { PortfolioCard } from "@/components/PortfolioCard";
import { VideoModal, type ModalVideo } from "@/components/VideoModal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  EASE_LUX,
  VIEWPORT_ONCE,
  revealVariants,
  staggerVariants,
} from "@/lib/motion";

type PortfolioProps = {
  images: AssetAvailability;
};

export function Portfolio({ images }: PortfolioProps) {
  const section = siteConfig.portfolioSection;
  const reduceMotion = useReducedMotion() ?? false;
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const closeVideo = useCallback(() => setActiveItem(null), []);
  const openVideo = useCallback((item: PortfolioItem) => setActiveItem(item), []);

  const fadeUp: Variants = revealVariants(reduceMotion, 22, 0.8);
  const cardVariant: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_LUX } },
      };

  const activeImage = activeItem ? siteImages[activeItem.imageKey] : null;
  const modalVideo: ModalVideo | null =
    activeItem && activeItem.videoUrl
      ? {
          src: activeItem.videoUrl,
          poster:
            activeImage && images[activeItem.imageKey] ? activeImage.src : undefined,
          title: activeItem.title,
          category: `${activeItem.category}${activeItem.isConcept ? " · Concept Sample" : ""}`,
          aspect: activeItem.videoAspect ?? "portrait",
        }
      : null;

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative overflow-hidden bg-ink pb-10 pt-12 sm:pb-12 sm:pt-14 lg:pb-12 lg:pt-8"
    >
      <div className="shell relative">
        {/* Section heading */}
        <motion.div
          variants={staggerVariants(0.09)}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4"
        >
          <div className="max-w-[720px]">
            <motion.div variants={fadeUp}>
              <SectionLabel>{section.label}</SectionLabel>
            </motion.div>
            <motion.h2
              id="portfolio-heading"
              variants={fadeUp}
              className="mt-3.5 font-serif text-[length:clamp(2rem,3.1vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.015em] text-cream"
            >
              {section.title}
            </motion.h2>
          </div>

          <motion.a
            variants={fadeUp}
            href={section.explore.href}
            className="group inline-flex items-center gap-2 pb-1.5 text-[13px] font-medium text-gold-light transition-colors duration-300 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink xl:text-[13.5px]"
          >
            {section.explore.label}
            <ArrowRight
              aria-hidden="true"
              className="h-[15px] w-[15px] transition-transform duration-500 ease-lux group-hover:translate-x-1"
            />
          </motion.a>
        </motion.div>

        {/* Five-card editorial row — 2 columns on phones, 3 on tablets, 5 on desktop */}
        <motion.ul
          variants={staggerVariants(reduceMotion ? 0 : 0.08, 0.04)}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4 lg:mt-7 lg:flex-nowrap lg:gap-4 xl:gap-5"
        >
          {portfolioItems.map((item) => (
            <motion.li
              key={item.id}
              variants={cardVariant}
              className="w-[calc(50%_-_0.375rem)] sm:w-[calc(33.333%_-_0.667rem)] sm:max-w-[280px] lg:w-auto lg:max-w-none lg:min-w-0 lg:flex-1"
            >
              <PortfolioCard
                item={item}
                imageAvailable={images[item.imageKey]}
                onPlay={openVideo}
              />
            </motion.li>
          ))}
        </motion.ul>

        {/* Concept disclosure stays available to assistive tech without cluttering the design. */}
        <p className="sr-only">{section.disclaimer}</p>
      </div>

      <VideoModal open={activeItem !== null} onClose={closeVideo} video={modalVideo} />
    </section>
  );
}
