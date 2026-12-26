"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Star } from "lucide-react";
import { siteConfig, siteImages } from "@/config/site";
import type { AssetAvailability } from "@/lib/assets";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { VIEWPORT_ONCE, revealVariants, staggerVariants } from "@/lib/motion";

type TestimonialsProps = {
  /** Server-side check of /public/images - missing avatars fall back to a monogram. */
  images: AssetAvailability;
};

/** Five-star row - filled gold up to the testimonial's rating. */
function Stars({ rating, name }: { rating: number; name: string }) {
  return (
    <div
      role="img"
      aria-label={`Rated ${rating} out of 5 stars by ${name}`}
      className="mt-1.5 flex items-center justify-center gap-[3px] xl:mt-2"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          strokeWidth={1.3}
          className={
            index < rating
              ? "h-[12px] w-[12px] fill-gold text-gold xl:h-[13px] xl:w-[13px]"
              : "h-[12px] w-[12px] fill-gold/20 text-gold/30 xl:h-[13px] xl:w-[13px]"
          }
        />
      ))}
    </div>
  );
}

/**
 * "Client Love" testimonial column - sits to the right of Why Work With Me
 * in the editorial two-column row (see WhyWorkWithMe).
 */
export function Testimonials({ images }: TestimonialsProps) {
  const section = siteConfig.testimonialsSection;
  const reduceMotion = useReducedMotion() ?? false;

  const fadeUp: Variants = revealVariants(reduceMotion, 20, 0.75);
  const cardVariant: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <motion.div
      variants={staggerVariants(reduceMotion ? 0 : 0.08, 0.04)}
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={VIEWPORT_ONCE}
    >
      <motion.div variants={fadeUp}>
        <SectionLabel>{section.label}</SectionLabel>
      </motion.div>

      <motion.h2
        id="testimonials-heading"
        variants={fadeUp}
        className="mt-3.5 font-serif text-[length:clamp(1.95rem,2.95vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.015em] text-cream"
      >
        {section.title}
      </motion.h2>

      <motion.ul
        variants={staggerVariants(reduceMotion ? 0 : 0.085, 0.06)}
        className="mt-5 grid gap-3 sm:grid-cols-3 xl:mt-6"
      >
        {section.items.map((item) => {
          const avatar = siteImages[item.avatarKey];
          const avatarAvailable = images[item.avatarKey];

          return (
            <motion.li key={item.name} variants={cardVariant} className="h-full">
              <figure className="flex h-full flex-col rounded-[12px] border border-white/[0.07] bg-[#171411]/90 p-3.5 transition-[border-color,background-color] duration-500 ease-lux hover:border-gold/35 hover:bg-[#1a1613] lg:p-2.5 xl:p-4">
                <div className="flex items-start gap-2.5 lg:gap-2 xl:gap-2.5">
                  <span className="relative mt-0.5 h-8 w-8 shrink-0 overflow-hidden rounded-full border border-gold/30 bg-[radial-gradient(circle_at_30%_25%,#F3D5B1_0%,#C9A477_40%,#4A3524_100%)] lg:h-7 lg:w-7 xl:h-[34px] xl:w-[34px]">
                    {avatarAvailable ? (
                      <Image
                        src={avatar.src}
                        alt={avatar.alt}
                        fill
                        loading="lazy"
                        sizes="34px"
                        className="object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center font-serif text-[11px] font-semibold italic text-[#22160D]"
                      >
                        {item.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </span>
                    )}
                  </span>

                  <blockquote className="min-w-0 text-[11px] leading-[1.5] text-cream/80 lg:text-[10.5px] lg:leading-[1.48] xl:text-[12px] xl:leading-[1.52]">
                    <span aria-hidden="true" className="text-gold-light/90">
                      &ldquo;
                    </span>
                    {item.quote}
                    <span aria-hidden="true" className="text-gold-light/90">
                      &rdquo;
                    </span>
                  </blockquote>
                </div>

                <figcaption className="mt-auto pt-2.5 xl:pt-3">
                  <div className="border-t border-white/[0.06] pt-2 text-center xl:pt-2.5">
                    <p className="text-[11.5px] font-semibold leading-none text-cream xl:text-[12px]">
                      {item.name}
                    </p>
                    <p className="mt-1.5 text-[9px] font-medium leading-none tracking-[0.015em] text-cream/50 xl:text-[9.5px]">
                      {item.role}
                    </p>
                    <Stars rating={item.rating} name={item.name} />
                  </div>
                </figcaption>
              </figure>
            </motion.li>
          );
        })}
      </motion.ul>
    </motion.div>
  );
}
