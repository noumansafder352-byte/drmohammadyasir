"use client";

import { motion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/animations";

type LineMotifProps = {
  className?: string;
  /** Draw on page load (hero) or when scrolled into view. */
  trigger?: "load" | "view";
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  /** Show the chest-piece terminal at the end of the line. */
  terminal?: boolean;
};

/**
 * The site's signature motif: one continuous line that echoes the
 * stethoscope tubing in the brand mark, ending in a small chest-piece ring.
 * Purely decorative.
 */
export function LineMotif({
  className,
  trigger = "view",
  delay = 0,
  duration = 2.6,
  strokeWidth = 1.5,
  terminal = true,
}: LineMotifProps) {
  const animateProps =
    trigger === "load"
      ? { animate: "drawn" }
      : { whileInView: "drawn", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <motion.svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1200 420"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      initial="hidden"
      {...animateProps}
    >
      <motion.path
        d="M-40 330 C 140 330 210 360 330 300 C 470 230 420 90 560 80 C 700 70 700 250 640 300 C 590 342 520 300 560 240 C 610 165 760 190 840 250 C 925 314 1010 300 1060 230"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          drawn: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration, ease: EASE_IN_OUT, delay },
              opacity: { duration: 0.3, delay },
            },
          },
        }}
      />
      {terminal && (
        <motion.g
          variants={{
            hidden: { opacity: 0, scale: 0.4 },
            drawn: { opacity: 1, scale: 1, transition: { delay: delay + duration * 0.92, duration: 0.6 } },
          }}
          style={{ transformOrigin: "1080px 205px", transformBox: "view-box" }}
        >
          <circle cx="1080" cy="205" r="30" stroke="currentColor" strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
          <circle cx="1080" cy="205" r="17" stroke="currentColor" strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" opacity="0.6" />
          <circle cx="1080" cy="205" r="3" fill="currentColor" />
        </motion.g>
      )}
    </motion.svg>
  );
}
