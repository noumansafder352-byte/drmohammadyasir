"use client";

import { motion, useReducedMotion } from "motion/react";

// Two heartbeats on a flat baseline, drawn once when in view, then a
// soft cyan trace keeps travelling along the same path.
const BEAT = (x: number) =>
  `H${x} C${x + 10} 70 ${x + 14} 56 ${x + 22} 56 C${x + 30} 56 ${x + 33} 70 ${x + 42} 70 H${x + 58} L${x + 66} 82 L${x + 80} 12 L${x + 95} 108 L${x + 105} 70 H${x + 128} C${x + 140} 70 ${x + 146} 48 ${x + 160} 48 C${x + 174} 48 ${x + 179} 70 ${x + 192} 70`;
const D = `M0 70 ${BEAT(90)} ${BEAT(400)} H700`;

export function EcgLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg viewBox="0 0 700 120" fill="none" aria-hidden className={className} preserveAspectRatio="none">
      <motion.path
        d={D}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
      />
      {!reduce && (
        <motion.path
          d={D}
          pathLength={1}
          stroke="#1ebdd1"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="0.09 1"
          initial={{ strokeDashoffset: 0.09, opacity: 0 }}
          whileInView={{ strokeDashoffset: -1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            strokeDashoffset: { duration: 2.6, ease: "linear", repeat: Infinity, repeatDelay: 0.5, delay: 2.6 },
            opacity: { duration: 0.3, delay: 2.6 },
          }}
          style={{ filter: "drop-shadow(0 0 6px rgb(30 189 209 / 0.8))" }}
        />
      )}
    </svg>
  );
}
