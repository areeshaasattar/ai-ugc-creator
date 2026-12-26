"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { contactMailto, siteConfig, siteImages } from "@/config/site";
import type { AssetAvailability } from "@/lib/assets";
import { LuxLink } from "@/components/ui/LuxLink";
import { SilkPlaceholder } from "@/components/placeholders/SilkPlaceholder";
import { VIEWPORT_SOFT, revealVariants, staggerVariants } from "@/lib/motion";

type FinalCTAProps = {
  images: AssetAvailability;
};

export function FinalCTA({ images }: FinalCTAProps) {
  const section = siteConfig.ctaSection;
  const reduceMotion = useReducedMotion() ?? false;
  const hasBackground = images.ctaBackground;

  const fadeUp: Variants = revealVariants(reduceMotion, 20, 0.75);

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="relative bg-ink pb-5 pt-0 sm:pb-6 lg:pb-6"
    >
      {/* Banner uses a wider gutter than the content grid, matching the template's near-full-width strip. */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerVariants(0.09)}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_SOFT}
          className="relative isolate overflow-hidden rounded-2xl border border-line/80 bg-[#15110d] shadow-[0_38px_90px_-52px_rgba(0,0,0,0.95)] sm:rounded-[18px]"
        >
          {/* Background: champagne silk (image when supplied, original art otherwise) */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 motion-safe:animate-silk-drift">
              {hasBackground ? (
                <Image
                  src={siteImages.ctaBackground.src}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 1440px) 1400px, 100vw"
                  className="object-cover object-center opacity-95"
                />
              ) : (
                <SilkPlaceholder />
              )}
            </div>

            {/* Legibility + depth overlays — dark on the copy side, silk stays visible on the right */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,11,9,0.82)_0%,rgba(13,11,9,0.74)_18%,rgba(13,11,9,0.54)_42%,rgba(13,11,9,0.18)_72%,rgba(13,11,9,0.04)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,12,11,0.28)_0%,transparent_32%,transparent_68%,rgba(13,12,11,0.35)_100%)]" />
            <div className="grain opacity-40" />
          </div>

          <div className="relative grid items-center gap-7 px-6 py-9 sm:px-10 sm:py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8 lg:py-7 lg:pl-[15.5%] lg:pr-[7%] xl:py-8">
            <div className="text-left">
              <motion.h2
                id="cta-heading"
                variants={fadeUp}
                className="text-balance font-serif text-[length:clamp(1.3rem,6.3vw,1.75rem)] font-medium leading-[1.12] tracking-[-0.015em] text-cream lg:text-[length:clamp(1.75rem,2.95vw,2.65rem)]"
              >
                <span className="block">{section.titleLine1}</span>
                <span className="block">
                  {section.titleLine2Lead} {section.titleLine2Rest}
                </span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-2.5 max-w-[29rem] text-[13.5px] leading-[1.55] text-cream/80 xl:text-[14.5px]"
              >
                {section.description}
              </motion.p>
            </div>

            <motion.div
              variants={fadeUp}
              className="flex flex-col items-stretch gap-5 sm:flex-row sm:items-center lg:justify-end lg:gap-7"
            >
              <span
                aria-hidden="true"
                className="hidden h-px w-16 bg-gradient-to-r from-transparent via-gold/35 to-gold/50 sm:block xl:w-24"
              />
              <LuxLink
                href={contactMailto}
                size="lg"
                className="w-full sm:w-auto sm:min-w-[172px] xl:min-w-[190px]"
                ariaLabel={`${section.buttonLabel} - email ${siteConfig.contact.email}`}
              >
                {section.buttonLabel}
              </LuxLink>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
