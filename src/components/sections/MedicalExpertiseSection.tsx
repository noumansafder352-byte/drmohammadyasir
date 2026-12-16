"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Activity,
  Bean,
  Bone,
  Droplet,
  FlaskConical,
  HandHeart,
  HeartPulse,
  Microscope,
  Pill,
  ShieldPlus,
  Stethoscope,
  Syringe,
  Thermometer,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { CONDITIONS, CONTACT } from "@/lib/constants";
import { SECTION_IDS } from "@/lib/navigation";
import { EASE_OUT, VIEWPORT, fadeUp, stagger } from "@/lib/animations";

const ICONS: Record<(typeof CONDITIONS)[number]["icon"], LucideIcon> = {
  syringe: Syringe,
  "heart-pulse": HeartPulse,
  thermometer: Thermometer,
  wind: Wind,
  bone: Bone,
  droplet: Droplet,
  bean: Bean,
  pill: Pill,
  flask: FlaskConical,
  stethoscope: Stethoscope,
  "shield-plus": ShieldPlus,
  microscope: Microscope,
  activity: Activity,
  "hand-heart": HandHeart,
};

const ECG_PATH = "M0 20 H560 L572 20 L582 4 L596 36 L606 10 L614 20 H1200";

export function MedicalExpertiseSection() {
  const reduce = useReducedMotion();
  return (
    <section
      id={SECTION_IDS.expertise}
      aria-labelledby="expertise-title"
      className="section-y relative isolate overflow-hidden bg-mist"
    >
      {/* Soft teal wash in the upper right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-48 -z-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(30_189_209/0.10),transparent)]"
      />

      <div className="container-site">
        {/* ---------- Heading row ---------- */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-teal">
                <span aria-hidden className="h-px w-8 bg-teal" />
                Areas of Medical Expertise
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="expertise-title" className="text-display-md mt-5 max-w-2xl font-semibold">
                Medical Expertise Across a Range of Health Conditions
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[1.0625rem] leading-relaxed text-charcoal/75">
              Professional medical consultation and guidance for various health conditions.
            </p>
            <Button href={CONTACT.whatsappHref} className="mt-7">
              Book a Consultation
            </Button>
          </Reveal>
        </div>

        {/* ---------- Heartbeat divider (clip-path reveal) ---------- */}
        <ClipReveal from="left" delay={0.15} className="mt-14 lg:mt-20">
          <svg aria-hidden viewBox="0 0 1200 40" preserveAspectRatio="none" className="h-10 w-full overflow-visible">
            {/* Base trace draws in once */}
            <motion.path
              d={ECG_PATH}
              stroke="rgb(30 135 155 / 0.45)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 1.8, ease: EASE_OUT, delay: 0.3 }}
            />
            {/* Glowing pulse that travels along the trace, like a heart monitor */}
            {!reduce && (
              <motion.path
                d={ECG_PATH}
                pathLength={1}
                stroke="var(--color-cyan)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                strokeDasharray="0.14 1.16"
                style={{ filter: "drop-shadow(0 0 5px rgb(30 189 209 / 0.85))" }}
                initial={{ strokeDashoffset: 0.14 }}
                animate={{ strokeDashoffset: -1.16 }}
                transition={{ duration: 3.4, ease: "linear", repeat: Infinity, repeatDelay: 0.8, delay: 2 }}
              />
            )}
          </svg>
        </ClipReveal>

        {/* ---------- Conditions list ---------- */}
        <motion.ul
          aria-label="Medical conditions"
          variants={stagger(0.05, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-4 grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-x-14"
        >
          {CONDITIONS.map((condition) => {
            const Icon = ICONS[condition.icon];
            return (
              <motion.li key={condition.title} variants={fadeUp} className="group relative border-b border-line">
                <div className="flex gap-5 py-7">
                  <span
                    aria-hidden
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-teal shadow-[0_6px_18px_-10px_rgb(10_42_71/0.35)] ring-1 ring-line transition-[color,background-color,box-shadow,translate,rotate] duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:-rotate-6 group-hover:bg-teal group-hover:text-white group-hover:ring-teal motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0"
                  >
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-navy transition-colors duration-500 group-hover:text-deep-teal">
                      {condition.title}
                    </h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-charcoal/65">{condition.description}</p>
                  </div>
                </div>
                {/* Accent line draws along the divider on hover */}
                <span
                  aria-hidden
                  className="absolute -bottom-px left-0 h-[2px] w-full origin-left scale-x-0 bg-[linear-gradient(90deg,var(--color-teal),var(--color-cyan))] transition-transform duration-700 ease-out-soft group-hover:scale-x-100"
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
