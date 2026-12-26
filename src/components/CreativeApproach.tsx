"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { siteConfig, siteImages } from "@/config/site";
import type { AssetAvailability } from "@/lib/assets";
import { BrandMark } from "@/components/ui/BrandMark";
import { AvatarPlaceholder } from "@/components/placeholders/AvatarPlaceholder";
import { EASE_LUX, VIEWPORT_ONCE } from "@/lib/motion";

type CreativeApproachProps = {
  images: AssetAvailability;
};

/**
 * The "Creative Approach" editorial card.
 *
 * NOTE: this block is not part of the current page template, so it is * intentionally NOT rendered anywhere. It is kept here so the work is
 * preserved — to bring it back, render `<CreativeApproach images={images} />`
 * from any section (for example below `WhyWorkWithMe`).
 */
export function CreativeApproach({ images }: CreativeApproachProps) {
  const approach = siteConfig.whySection.approach;
  const reduceMotion = useReducedMotion() ?? false;

  const cardVariant: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.35 } } }
    : {
        hidden: { opacity: 0, y: 36 },
        show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE_LUX, delay: 0.1 } },
      };

  return (
    <motion.article
      variants={cardVariant}
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={VIEWPORT_ONCE}
      className="relative overflow-hidden rounded-[1.75rem] border border-line bg-[linear-gradient(150deg,#27201A_0%,#1A1512_46%,#12100E_100%)] p-6 shadow-[0_44px_110px_-46px_rgba(0,0,0,0.95)] sm:rounded-[2rem] sm:p-8 lg:p-9"
    >
      {/* Decorative layers */}
      <BrandMark className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 text-gold/[0.07] motion-safe:animate-turn-slow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-gold/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-28 h-80 w-80 rounded-full border border-gold/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(201,164,119,0.14)_0%,transparent_66%)]"
      />

      <div className="relative">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-gold">
          {approach.label}
        </p>
        <h3 className="mt-3 font-serif text-[1.8rem] font-medium leading-tight tracking-[-0.01em] text-cream sm:text-[2.1rem]">
          {approach.titleLead}{" "}
          <span className="font-normal italic text-gold-light">{approach.titleAccent}</span>
        </h3>
        <p className="mt-3.5 max-w-[30rem] text-[14.5px] leading-[1.78] text-sand">
          {approach.description}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-x-7 sm:grid-cols-2">
          {approach.pillars.map((pillar) => (
            <div key={pillar.index} className="border-t border-line py-3.5">
              <dt className="flex items-baseline gap-2.5 text-[13px] font-semibold tracking-[0.02em] text-cream">
                <span className="font-serif text-[12.5px] italic text-gold-light">
                  {pillar.index}
                </span>
                {pillar.name}
              </dt>
              <dd className="mt-1 pl-[1.95rem] text-[12.5px] leading-relaxed text-sand/90">
                {pillar.text}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex items-center gap-3.5 border-t border-line pt-5">
          {images.creatorAvatar ? (
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gold/45">
              <Image
                src={siteImages.creatorAvatar.src}
                alt={siteImages.creatorAvatar.alt}
                fill
                loading="lazy"
                sizes="48px"
                className="object-cover"
              />
            </span>
          ) : (
            <AvatarPlaceholder monogram={siteConfig.brand.monogram} />
          )}
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cream">
              {approach.signature.name}
            </p>
            <p className="mt-1 text-[12px] text-sand">{approach.signature.role}</p>
          </div>
          <BrandMark className="ml-auto h-4 w-4 shrink-0 text-gold/70" />
        </div>
      </div>
    </motion.article>
  );
}
