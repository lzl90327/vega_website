"use client";

import { useReducedMotion } from "framer-motion";

export function useRevealMotion() {
  const reduce = useReducedMotion();

  return {
    reduce: Boolean(reduce),
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    fadeUp: {
      hidden: { opacity: 0, y: reduce ? 0 : 20 },
      visible: { opacity: 1, y: 0 },
    },
    fadeScale: {
      hidden: { opacity: 0, scale: reduce ? 1 : 0.96 },
      visible: { opacity: 1, scale: 1 },
    },
    fadeX: (dir: -1 | 1) => ({
      hidden: { opacity: 0, x: reduce ? 0 : 30 * dir },
      visible: { opacity: 1, x: 0 },
    }),
    transition: (duration = 0.45, delay = 0) => ({
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    }),
  };
}
