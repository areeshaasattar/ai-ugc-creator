import type { Variants } from "framer-motion";

/** Signature "luxury" easing — fast start, long soft landing. */
export const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];
/** Symmetric easing for ambient loops. */
export const EASE_SOFT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;
export const VIEWPORT_SOFT = { once: true, amount: 0.25 } as const;

/**
 * Fade-up reveal. When the visitor prefers reduced motion, only a short,
 * non-vestibular opacity fade remains.
 */
export function revealVariants(reduce: boolean, distance = 28, duration = 0.8): Variants {
  if (reduce) {
    return {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.3 } },
    };
  }
  return {
    hidden: { opacity: 0, y: distance },
    show: { opacity: 1, y: 0, transition: { duration, ease: EASE_LUX } },
  };
}

/** Masked line reveal used for the hero headline. */
export function lineRevealVariants(reduce: boolean): Variants {
  if (reduce) {
    return {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.3 } },
    };
  }
  return {
    hidden: { y: "112%" },
    show: { y: "0%", transition: { duration: 0.95, ease: EASE_LUX } },
  };
}

/** Parent variant that staggers its children. */
export function staggerVariants(stagger = 0.09, delay = 0): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
}
