"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Award, GraduationCap, HeartHandshake, ShieldCheck, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { REASONS } from "@/lib/constants";
import { SECTION_IDS } from "@/lib/navigation";
import { EASE_OUT, VIEWPORT } from "@/lib/animations";

const ICONS: LucideIcon[] = [Award, GraduationCap, HeartHandshake, ShieldCheck];
/** Node positions on the ring (%), matching each reason's place around the emblem. */
const NODES = [
  { x: 14.6, y: 14.6 },
  { x: 85.4, y: 14.6 },
  { x: 14.6, y: 85.4 },
  { x: 85.4, y: 85.4 },
];
const CYCLE = 3.6; // seconds per reason
/** Clockwise round the ring: top-right, bottom-right, bottom-left, top-left. */
const ORDER = [1, 3, 2, 0];

type ReasonProps = {
  index: number;
  side: "left" | "right";
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
};

function Reason({ index, side, active, onEnter, onLeave }: ReasonProps) {
  const reduce = useReducedMotion();
  const reason = REASONS[index];
  const left = side === "left";

  return (
    <Reveal delay={0.25 + index * 0.1}>
      <div
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        tabIndex={0}
        className={`flex items-start gap-5 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-teal/40 lg:gap-6 ${
          left ? "lg:flex-row-reverse lg:text-right" : ""
        }`}
      >
        {/* Connector toward the emblem (desktop) */}
        <motion.span
          aria-hidden
          className={`relative mt-4 hidden h-px xl:mt-[1.1rem] w-10 shrink-0 bg-gradient-to-r transition-opacity duration-500 xl:w-16 lg:block ${
            left ? "origin-left from-teal/15 to-teal" : "origin-right from-teal to-teal/15"
          } ${active ? "opacity-100" : "opacity-35"}`}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.5 + index * 0.1 }}
        >
          <span
            className={`absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-cyan transition-shadow duration-500 ${
              left ? "right-0" : "left-0"
            } ${active ? "shadow-[0_0_0_5px_rgb(30_189_209/0.2)]" : ""}`}
          />
        </motion.span>

        <div className={`flex min-w-0 flex-1 flex-col ${left ? "lg:items-end" : ""}`}>
          <h3
            className={`font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.015em] transition-colors duration-500 xl:text-[1.5rem] ${
              active ? "text-navy" : "text-navy/55"
            }`}
          >
            {reason.title}
          </h3>
          <p className="mt-2.5 max-w-[22rem] leading-relaxed text-charcoal/70">{reason.description}</p>
        </div>
      </div>
    </Reveal>
  );
}

function Emblem({ active, running }: { active: number; running: boolean }) {
  const reduce = useReducedMotion();
  const Icon = ICONS[active];

  return (
    <motion.div
      aria-hidden
      className="relative mx-auto size-[18rem] sm:size-[21rem] lg:size-[19rem] xl:size-[23rem]"
      initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: -12 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.3, ease: EASE_OUT }}
    >
      <div className="absolute -inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgb(30_189_209/0.14),transparent)]" />
      <div className="absolute inset-0 animate-orbit rounded-full border border-dashed border-teal/30" />

      {/* White ring with a progress arc that sweeps toward the next reason */}
      <div className="absolute inset-[7%] rounded-full border border-line bg-white shadow-[0_50px_90px_-45px_rgb(10_42_71/0.45)]" />
      <svg viewBox="0 0 100 100" className="absolute inset-[7%] -rotate-90">
        <motion.circle
          key={`${active}-${running}`}
          cx="50"
          cy="50"
          r="49"
          fill="none"
          stroke="url(#why-arc)"
          strokeWidth="1"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          initial={{ strokeDashoffset: running && !reduce ? 1 : 0 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: running && !reduce ? CYCLE : 0, ease: "linear" }}
        />
        <defs>
          <linearGradient id="why-arc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1ebdd1" />
            <stop offset="100%" stopColor="#1e879b" />
          </linearGradient>
        </defs>
      </svg>

      {/* Brand disc */}
      <div className="absolute inset-[14%] overflow-hidden rounded-full bg-[linear-gradient(135deg,#1f8ca0_0%,#16728b_35%,#0f4a68_70%,#0a2a47_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_25%_20%,rgb(255_255_255/0.18),transparent_70%)]" />

        {/* Pulse rings */}
        {!reduce &&
          [0, 1].map((r) => (
            <motion.span
              key={`${active}-${r}`}
              className="absolute left-1/2 top-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50"
              initial={{ scale: 0.9, opacity: 0.7 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ duration: 2.2, ease: "easeOut", delay: 0.2 + r * 0.7, repeat: Infinity, repeatDelay: 0.6 }}
            />
          ))}

        {/* Morphing centre icon */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="absolute inset-0 flex items-center justify-center"
            initial={reduce ? false : { opacity: 0, scale: 0.5, rotate: -30, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
            exit={reduce ? undefined : { opacity: 0, scale: 1.4, rotate: 20, filter: "blur(10px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="flex size-[38%] items-center justify-center rounded-full bg-white/12 ring-1 ring-white/30 backdrop-blur-sm">
              <Icon className="size-[48%] text-white" strokeWidth={1.4} />
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Reason nodes on the ring */}
      {NODES.map((n, i) => {
        const NodeIcon = ICONS[i];
        const on = i === active;
        return (
          <span
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <motion.span
              className="block"
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={VIEWPORT}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: reduce ? 0 : 0.6 + i * 0.12 }}
            >
              <span
                className={`flex size-11 items-center justify-center rounded-full border transition-all duration-500 ease-out-soft ${
                  on
                    ? "scale-115 border-cyan bg-cyan text-navy shadow-[0_0_0_7px_rgb(30_189_209/0.18)]"
                    : "border-line bg-white text-teal shadow-[0_10px_24px_-12px_rgb(10_42_71/0.35)]"
                }`}
              >
                <NodeIcon className="size-[1.1rem]" strokeWidth={1.7} />
              </span>
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
}

export function WhyChooseUsSection() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(ORDER[0]);
  const [hovering, setHovering] = useState(false);
  const running = inView && !hovering && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => ORDER[(ORDER.indexOf(a) + 1) % ORDER.length]), CYCLE * 1000);
    return () => clearTimeout(t);
  }, [active, running]);

  const props = (index: number) => ({
    index,
    active: active === index,
    onEnter: () => {
      setHovering(true);
      setActive(index);
    },
    onLeave: () => setHovering(false),
  });

  return (
    <section
      id={SECTION_IDS.whyChoose}
      aria-labelledby="why-title"
      className="section-y relative isolate overflow-hidden bg-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgb(10_42_71/0.06)_1px,transparent_1px)] bg-[size:26px_26px] [mask-image:radial-gradient(45%_55%_at_50%_62%,black,transparent)]"
      />

      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 id="why-title" className="text-display-lg font-semibold">
              Experience That Makes a Difference
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-charcoal/75">
              Choosing the right medical specialist is an important step towards better health. Our approach combines
              professional expertise with attentive and responsible patient care.
            </p>
          </Reveal>
        </div>

        <div
          ref={ref}
          className="mt-16 grid items-center gap-y-14 sm:gap-x-10 lg:mt-24 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-6 xl:gap-x-10"
        >
          <div className="order-2 grid gap-12 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:content-between lg:gap-24 lg:self-stretch lg:py-4">
            <Reason side="left" {...props(0)} />
            <Reason side="left" {...props(2)} />
          </div>
          <div className="order-1 lg:order-2">
            <Emblem active={active} running={running} />
          </div>
          <div className="order-3 grid gap-12 sm:grid-cols-2 lg:grid-cols-1 lg:content-between lg:gap-24 lg:self-stretch lg:py-4">
            <Reason side="right" {...props(1)} />
            <Reason side="right" {...props(3)} />
          </div>
        </div>
      </div>
    </section>
  );
}
