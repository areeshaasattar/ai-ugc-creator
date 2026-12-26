"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Global motion policy: Framer Motion automatically honours the visitor's
 * `prefers-reduced-motion` setting (transform/layout animations are disabled,
 * gentle opacity transitions remain). Components also check `useReducedMotion`
 * to shorten or skip reveals.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
