"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { AssetAvailability } from "@/lib/assets";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Testimonials } from "@/components/Testimonials";
import { VIEWPORT_ONCE, revealVariants, staggerVariants } from "@/lib/motion";

type WhyWorkWithMeProps = {
  images: AssetAvailability;
};

/**
 * Editorial two-column row:
 * left  - "Why Work With Me" benefits   (#about)
 * right - "Client Love" testimonials     (#testimonials)
 * separated by a hairline divider, exactly as in the design template.
 */
export function WhyWorkWithMe({ images }: WhyWorkWithMeProps) {
  const section = siteConfig.whySection;
  const reduceMotion = useReducedMotion() ?? false;

  const fadeUp: Variants = revealVariants(reduceMotion, 20, 0.75);
  const benefitVariant: Variants = revealVariants(reduceMotion, 12, 0.5);

  return (
    <section
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-ink pb-5 pt-3 sm:pb-6 sm:pt-4 lg:pb-5 lg:pt-4"
    >
      <div className="shell relative grid gap-10 lg:grid-cols-[minmax(0,0.37fr)_minmax(0,0.63fr)] lg:gap-0">
        {/* Left — mindset + benefits */}
        <motion.div
          id="about"
          variants={staggerVariants(0.08)}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="relative lg:pr-8 xl:pr-12"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>{section.label}</SectionLabel>
          </motion.div>

          <motion.h2
            id="approach-heading"
            variants={fadeUp}
            className="mt-3.5 font-serif text-[length:clamp(1.95rem,2.95vw,2.7rem)] font-medium leading-[1.1] tracking-[-0.015em] text-cream"
          >
            <span className="block">{section.titleLead}</span>
            <span className="block">{section.titleAccent}</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-3.5 max-w-[27rem] text-[14.5px] leading-[1.68] text-cream/80 xl:text-[15.5px]"
          >
            {section.description}
          </motion.p>

          <motion.ul
            variants={staggerVariants(reduceMotion ? 0 : 0.06, 0.06)}
            className="mt-5 grid gap-y-2.5"
          >
            {section.benefits.map((benefit) => (
              <motion.li
                key={benefit}
                variants={benefitVariant}
                className="flex items-center gap-2.5 text-[13px] font-medium leading-snug text-cream/90 xl:text-[14px]"
              >
                <Check
                  aria-hidden="true"
                  className="h-[17px] w-[17px] shrink-0 text-gold-light"
                  strokeWidth={1.9}
                />
                {benefit}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right — Client Love / testimonials */}
        <div
          id="testimonials"
          aria-labelledby="testimonials-heading"
          className="relative lg:pl-8 xl:pl-12"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 hidden w-px bg-gradient-to-b from-transparent via-line to-transparent lg:block"
          />
          <Testimonials images={images} />
        </div>
      </div>
    </section>
  );
}
