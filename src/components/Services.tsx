"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Package,
  ShoppingBag,
  Sparkles,
  SquarePlay,
  UserRound,
} from "lucide-react";
import { siteConfig, siteImages } from "@/config/site";
import type { AssetAvailability } from "@/lib/assets";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PhonePlaceholder } from "@/components/placeholders/PhonePlaceholder";
import { VIEWPORT_SOFT, revealVariants, staggerVariants } from "@/lib/motion";

const SERVICE_ICONS = {
  bag: ShoppingBag,
  user: UserRound,
  package: Package,
  play: SquarePlay,
  sparkles: Sparkles,
} as const;

type ServicesProps = {
  images: AssetAvailability;
};

export function Services({ images }: ServicesProps) {
  const section = siteConfig.servicesSection;
  const reduceMotion = useReducedMotion() ?? false;
  const hasPhone = images.servicesPhone;

  const fadeUp: Variants = revealVariants(reduceMotion, 22, 0.75);
  const fadeIn: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-y border-white/[0.035] bg-ink py-12 sm:py-14 lg:pb-7 lg:pt-10 xl:pb-8 xl:pt-10"
    >
      {/* Ambient backdrop — quiet arcs echoing the template's right-edge circles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[20%] top-1/2 aspect-square w-[64%] max-w-[880px] -translate-y-1/2 rounded-full border border-gold/[0.11]" />
        <div className="absolute -right-[8%] top-1/2 aspect-square w-[46%] max-w-[640px] -translate-y-1/2 rounded-full border border-gold/[0.07]" />
        <div className="absolute left-[-14%] top-1/2 aspect-square w-[52%] max-w-[720px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,164,119,0.11)_0%,rgba(201,164,119,0.03)_42%,transparent_68%)]" />
      </div>

      <div className="shell relative grid items-center gap-10 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-8 xl:gap-14">
        {/* Smartphone visual — blends into the section without a card frame */}
        <motion.div
          variants={fadeIn}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_SOFT}
          className="relative"
        >
          <div
            data-asset={siteImages.servicesPhone.src}
            className="group relative mx-auto aspect-[1.14/1] w-full max-w-[540px] overflow-hidden lg:mx-0 lg:-ml-2 lg:aspect-[1.1/1] lg:max-w-none xl:-ml-3"
          >
            {hasPhone ? (
              <>
                <Image
                  src={siteImages.servicesPhone.src}
                  alt={siteImages.servicesPhone.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 960px) 38vw, (min-width: 640px) 70vw, 94vw"
                  className="object-cover object-[44%_50%] transition-transform duration-700 ease-lux group-hover:scale-[1.015]"
                />
                {/* Feather the bitmap edges into the ink background */}
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-ink via-ink/60 to-transparent" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                <div aria-hidden="true" className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-ink via-ink/55 to-transparent" />
                <div aria-hidden="true" className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink via-ink/55 to-transparent" />
              </>
            ) : (
              <PhonePlaceholder alt={siteImages.servicesPhone.alt} />
            )}
          </div>
        </motion.div>

        {/* Services content */}
        <motion.div
          variants={staggerVariants(0.07, 0.04)}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_SOFT}
          className="relative"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>{section.label}</SectionLabel>
          </motion.div>

          <motion.h2
            id="services-heading"
            variants={fadeUp}
            className="mt-3.5 font-serif text-[length:clamp(2rem,3.25vw,3rem)] font-medium leading-[1.05] tracking-[-0.015em] text-cream"
          >
            {section.title}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-2.5 max-w-[35rem] text-[14.5px] leading-[1.58] text-cream/80 sm:text-[15px] xl:text-[16px]"
          >
            {section.description}
          </motion.p>

          <motion.ul
            variants={staggerVariants(reduceMotion ? 0 : 0.065)}
            className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 xl:mt-6"
          >
            {section.items.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <motion.li key={service.title} variants={fadeUp} className="min-w-0">
                  <div className="group flex h-full min-h-[92px] w-full flex-col items-center justify-center gap-2.5 rounded-xl border border-white/[0.075] bg-[#171411]/85 px-3 py-3.5 text-center transition-[transform,border-color,background-color] duration-500 ease-lux hover:-translate-y-0.5 hover:border-gold/40 hover:bg-[#1b1714] xl:min-h-[100px]">
                    <Icon
                      aria-hidden="true"
                      className="h-[23px] w-[23px] text-gold-light transition-[transform,color] duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:text-gold"
                      strokeWidth={1.45}
                    />
                    <span className="text-[12px] font-medium leading-[1.3] tracking-[0.005em] text-cream/90 xl:text-[12.5px]">
                      {service.title}
                    </span>
                  </div>
                </motion.li>
              );
            })}

            {/* Gold CTA — always the 6th cell of the service grid */}
            <motion.li variants={fadeUp} className="flex min-w-0 items-center">
              <a
                href={section.cta.href}
                className="group flex h-[58px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[linear-gradient(135deg,#F1D7B7_0%,#E4C39D_48%,#D3AE84_100%)] px-2 text-[10.5px] font-semibold leading-none text-[#17110c] shadow-[0_16px_36px_-20px_rgba(0,0,0,0.9)] transition-[transform,filter,box-shadow] duration-500 ease-lux hover:-translate-y-0.5 hover:brightness-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:gap-2 sm:px-3 sm:text-[11px] xl:h-[62px] xl:px-4 xl:text-[13px]"
              >
                <span>{section.cta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-[15px] w-[15px] shrink-0 transition-transform duration-500 ease-lux group-hover:translate-x-1"
                />
              </a>
            </motion.li>
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
