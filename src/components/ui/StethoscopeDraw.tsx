"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";

const DRAW: [number, number, number, number] = [0.65, 0, 0.35, 1];

/**
 * Line-drawn stethoscope that draws itself in on load: earpieces, ear
 * tubes, then the long tube down to the chest piece, which then beats softly.
 */
type Props = {
  className?: string;
  delay?: number;
  /** Start when scrolled into view instead of on load. */
  inView?: boolean;
  /** Brighter strokes, for use on a solid coloured disc. */
  bright?: boolean;
};

export function StethoscopeDraw({ className = "", delay = 0.6, inView = false, bright = false }: Props) {
  const reduce = useReducedMotion();
  const trigger = (to: TargetAndTransition) =>
    inView ? { whileInView: to, viewport: { once: true, amount: 0.4 } } : { animate: to };
  const tube = `rgb(255 255 255 / ${bright ? 0.8 : 0.28})`;
  const ear = `rgb(255 255 255 / ${bright ? 0.9 : 0.35})`;
  const draw = (d: number, duration: number) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    ...trigger({ pathLength: 1, opacity: 1 }),
    transition: { pathLength: { duration, ease: DRAW, delay: delay + d }, opacity: { duration: 0.2, delay: delay + d } },
  });
  const pop = (d: number) => ({
    initial: reduce ? false : { scale: 0, opacity: 0 },
    ...trigger({ scale: 1, opacity: 1 }),
    transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] as const, delay: delay + d },
  });

  return (
    <svg aria-hidden viewBox="0 0 260 420" fill="none" className={`overflow-visible ${className}`} strokeLinecap="round" strokeLinejoin="round">
      {/* Earpieces */}
      <motion.circle cx="52" cy="22" r="7" fill={ear} {...pop(0)} style={{ transformOrigin: "52px 22px" }} />
      <motion.circle cx="138" cy="22" r="7" fill={ear} {...pop(0.1)} style={{ transformOrigin: "138px 22px" }} />

      {/* Ear tubes meeting at the yoke */}
      <g stroke={tube} strokeWidth="3">
        <motion.path d="M52 28 C 40 80, 58 128, 95 150" {...draw(0.25, 1)} />
        <motion.path d="M138 28 C 150 80, 132 128, 95 150" {...draw(0.25, 1)} />
      </g>
      <motion.circle cx="95" cy="152" r="5" fill={ear} {...pop(1.1)} style={{ transformOrigin: "95px 152px" }} />

      {/* Main tube down to the chest piece */}
      <motion.path
        d="M95 157 C 95 225, 160 250, 140 312 C 124 362, 72 350, 56 358"
        stroke={tube}
        strokeWidth="3.5"
        {...draw(1.15, 1.6)}
      />

      {/* Chest piece */}
      <motion.g {...pop(2.55)} style={{ transformOrigin: "38px 372px" }}>
        <circle cx="38" cy="372" r="20" stroke="rgb(30 189 209 / 0.85)" strokeWidth="3" fill="rgb(10 42 71 / 0.35)" />
        <circle cx="38" cy="372" r="9" fill="rgb(30 189 209 / 0.9)" />
      </motion.g>

      {/* Soft heartbeat from the chest piece */}
      {!reduce && (
        <motion.circle
          cx="38"
          cy="372"
          r="20"
          stroke="rgb(30 189 209 / 0.6)"
          strokeWidth="1.5"
          style={{ transformOrigin: "38px 372px" }}
          initial={{ scale: 1, opacity: 0 }}
          {...trigger({ scale: [1, 2.1], opacity: [0.7, 0] })}
          transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity, repeatDelay: 0.6, delay: delay + 3.1 }}
        />
      )}
    </svg>
  );
}
