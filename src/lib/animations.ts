import type { Transition, Variants } from "motion/react";

/** House easing: a long, calm deceleration. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const SPRING_SOFT: Transition = { type: "spring", stiffness: 150, damping: 18, mass: 0.6 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
};

export const stagger = (staggerChildren = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Line-mask reveal used for large headings (parent must clip overflow). */
export const lineRise: Variants = {
  hidden: { y: "105%" },
  visible: { y: "0%", transition: { duration: 1, ease: EASE_OUT } },
};

/** Shared viewport options so sections reveal once, slightly before fully in view. */
export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;
