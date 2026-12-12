"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT, VIEWPORT } from "@/lib/animations";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px. Keep small – the content is the point, not the motion. */
  y?: number;
  as?: "div" | "section" | "li" | "p" | "span";
};

/** Scroll-triggered fade/rise, played once. */
export function Reveal({ children, className, delay = 0, y = 22, as = "div" }: RevealProps) {
  const Comp = motion[as];
  const variants: Variants = {
    hidden: { opacity: 0, y },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_OUT, delay } },
  };
  return (
    <Comp className={className} initial="hidden" whileInView="visible" viewport={VIEWPORT} variants={variants}>
      {children}
    </Comp>
  );
}

type ClipRevealProps = {
  children: ReactNode;
  className?: string;
  /** "up" wipes in from the bottom, "left" from the left, "iris" opens from the centre. */
  from?: "up" | "left" | "iris";
  delay?: number;
};

const CLIP: Record<NonNullable<ClipRevealProps["from"]>, { hidden: string; visible: string }> = {
  up: { hidden: "inset(100% 0% 0% 0%)", visible: "inset(0% 0% 0% 0%)" },
  left: { hidden: "inset(0% 100% 0% 0%)", visible: "inset(0% 0% 0% 0%)" },
  iris: { hidden: "circle(0% at 50% 55%)", visible: "circle(85% at 50% 55%)" },
};

/** Image / panel reveal driven by clip-path. */
export function ClipReveal({ children, className, from = "up", delay = 0 }: ClipRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: CLIP[from].hidden }}
      whileInView={{ clipPath: CLIP[from].visible }}
      viewport={VIEWPORT}
      transition={{ duration: 1.25, ease: [0.77, 0, 0.18, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
