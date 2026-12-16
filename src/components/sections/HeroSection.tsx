"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type TargetAndTransition,
} from "motion/react";
import { useRef, type PointerEvent } from "react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { StethoscopeDraw } from "@/components/ui/StethoscopeDraw";
import { CONTACT, DOCTOR, IMAGES } from "@/lib/constants";
import { PAGES, SECTION_IDS } from "@/lib/navigation";
import { EASE_OUT } from "@/lib/animations";
import { useFinePointer } from "@/lib/useFinePointer";

const HEADLINE = ["Expert Medical Care.", "Experience You Can Trust."];
/** Slow, theatrical easing for the opening wipe. */
const CURTAIN: [number, number, number, number] = [0.77, 0, 0.18, 1];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const finePointer = useFinePointer();

  // Scroll: copy lifts away, the portrait sinks slowly, the halo turns.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const figureY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const haloRotate = useTransform(scrollYProgress, [0, 1], [0, 50]);

  // Pointer: layers drift by different amounts for a sense of depth.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 50, damping: 18, mass: 0.9 });
  const spy = useSpring(py, { stiffness: 50, damping: 18, mass: 0.9 });
  const figureX = useTransform(spx, (v) => v * -12);
  const haloX = useTransform(spx, (v) => v * 22);
  const haloY = useTransform(spy, (v) => v * 16);
  const glowX = useTransform(spx, (v) => v * 60);
  const glowY = useTransform(spy, (v) => v * 40);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!finePointer) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  /** With reduced motion, everything renders in its final state. */
  const from = (state: TargetAndTransition) => (reduce ? false : state);
  const enter = (delay: number, y = 18) => ({
    initial: from({ opacity: 0, y, filter: "blur(6px)" }),
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.1, ease: EASE_OUT, delay },
  });

  let wordIndex = 0;

  return (
    <section
      ref={ref}
      id={SECTION_IDS.hero}
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#1f8ca0_0%,#16728b_32%,#0f4a68_66%,#0a2a47_100%)] text-white"
    >
      {/* ---------------- Atmosphere ---------------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Soft top-left sheen, as on a lit card. */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_0%,rgb(255_255_255/0.08),transparent_70%)]" />
        {/* Deepening toward the lower edge so the portrait sits on shadow. */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/50 to-transparent" />
      </div>

      {/* Opening curtain: navy lifts away to reveal the gradient. */}
      {!reduce && (
        <motion.div
          aria-hidden
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 1.3, ease: CURTAIN, delay: 0.05 }}
          className="pointer-events-none absolute inset-0 -z-[5] bg-navy"
        />
      )}

      {/* Stethoscope drawn in behind the headline (larger screens). */}
      <StethoscopeDraw
        delay={0.7}
        className="pointer-events-none absolute left-[1.5vw] top-[19%] hidden w-[17vw] max-w-[20rem] lg:block"
      />

      <div className="relative flex flex-col lg:block lg:min-h-[100svh]">
        {/* ---------------- Copy ---------------- */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="container-site relative z-10 pb-6 pt-40 sm:pt-44 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20 lg:pt-44"
        >
          <div className="lg:w-[52%] xl:w-[54%]">
            <h1
              id="hero-title"
              // From lg up the portrait is sized by viewport height, so the headline is capped by
              // height as well (8.85svh ≈ portrait height / 9.5). This keeps the two in proportion on
              // short/wide or display-scaled laptops instead of the headline wrapping to four lines.
              className="text-[clamp(3rem,1.5rem+4vw,5.25rem)] lg:text-[clamp(2.75rem,min(1.5rem+4vw,8.85svh),5.25rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-white"
            >
              {HEADLINE.map((line) => (
                <span key={line} className="block">
                  {line.split(" ").map((word, w, words) => {
                    const i = wordIndex++;
                    return (
                      <span
                        key={word}
                        className="inline-block overflow-hidden pb-[0.12em] align-top"
                      >
                        <motion.span
                          className="inline-block"
                          initial={from({
                            y: "110%",
                            rotate: 5,
                            filter: "blur(8px)",
                          })}
                          animate={{ y: "0%", rotate: 0, filter: "blur(0px)" }}
                          transition={{
                            duration: 1.25,
                            ease: EASE_OUT,
                            delay: 0.75 + i * 0.075,
                          }}
                          style={{ transformOrigin: "0% 100%" }}
                        >
                          {word}
                        </motion.span>
                        {w < words.length - 1 && " "}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <div className="mt-9 lg:mt-[clamp(1.5rem,4svh,2.25rem)]">
              <motion.p
                {...enter(1.45, 10)}
                className="max-w-[34rem] text-[1.0625rem] leading-[1.75] text-white/85 md:text-lg"
              >
                Consult {DOCTOR.fullName} (MBBS, FCPS Medicine, CHPE),
                Classified Medical Specialist (PEMH) and former Personal
                Physician to the President of Pakistan, for expert medical
                advice, holistic and personalised healthcare you can trust.
              </motion.p>
            </div>

            <motion.div
              {...enter(1.6)}
              className="mt-10 lg:mt-[clamp(1.75rem,4.5svh,2.5rem)] flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <MagneticButton strength={6} className="w-full sm:w-auto">
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-8 font-display text-[0.975rem] font-semibold text-navy shadow-[0_18px_40px_-18px_rgb(5_20_40/0.8)] transition-[color,translate] duration-500 ease-out-soft sm:w-auto hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                >
                  {/* Fill rises on hover. */}
                  <span
                    aria-hidden
                    className="absolute inset-0 translate-y-full rounded-full bg-cyan transition-transform duration-500 ease-out-soft group-hover:translate-y-0"
                  />
                  <span className="relative">Book an Appointment</span>
                  <span className="relative flex size-7 items-center justify-center rounded-full bg-navy text-white transition-transform duration-500 ease-out-soft group-hover:rotate-[-45deg]">
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className="size-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
              </MagneticButton>
              <Button
                href={PAGES.services}
                variant="outline-light"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Medical Services
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* ---------------- Portrait ---------------- */}
        <div className="relative mx-auto mt-6 h-[min(64svh,32rem)] aspect-[1086/1448] sm:h-[min(70svh,40rem)] lg:absolute lg:bottom-0 lg:right-[3vw] lg:mt-0 lg:h-[min(84svh,58rem)] xl:right-[4vw] 2xl:right-[8vw]">
          {/* Glow behind the head and shoulders. */}
          <motion.div
            aria-hidden
            style={{ x: glowX, y: glowY }}
            initial={from({ opacity: 0, scale: 0.6 })}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: EASE_OUT, delay: 0.6 }}
            className="absolute left-1/2 top-[30%] -z-10 aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(30_189_209/0.45)_0%,rgb(30_189_209/0.12)_55%,transparent_100%)]"
          />

          {/* Halo: two fine rings that draw themselves, with a slow orbiting point. */}
          <motion.div
            aria-hidden
            style={{ x: haloX, y: haloY, rotate: haloRotate }}
            className="absolute left-1/2 top-[34%] -z-10 aspect-square w-[104%] -translate-x-1/2 -translate-y-1/2"
          >
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 size-full -rotate-90 overflow-visible"
            >
              <motion.circle
                cx="100"
                cy="100"
                r="98"
                fill="none"
                stroke="rgb(255 255 255 / 0.22)"
                strokeWidth="0.35"
                initial={from({ pathLength: 0 })}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 2.6,
                  ease: [0.65, 0, 0.35, 1],
                  delay: 0.7,
                }}
              />
              <motion.circle
                cx="100"
                cy="100"
                r="78"
                fill="none"
                stroke="rgb(30 189 209 / 0.4)"
                strokeWidth="0.35"
                strokeDasharray="0.6 2.4"
                initial={from({ opacity: 0 })}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.6, ease: EASE_OUT, delay: 1.5 }}
              />
            </svg>
            <div className="animate-orbit absolute inset-0">
              <motion.span
                initial={from({ scale: 0 })}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: 2.9 }}
                className="absolute left-1/2 top-[1%] block size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_18px_4px_rgb(30_189_209/0.7)]"
              />
            </div>
          </motion.div>

          {/* The doctor: rises into place from beneath the fold. */}
          <motion.div
            style={{ x: figureX, y: figureY }}
            className="absolute inset-0"
          >
            <motion.div
              initial={from({
                opacity: 0,
                y: 90,
                scale: 1.04,
                filter: "blur(14px)",
              })}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.8, ease: EASE_OUT, delay: 0.55 }}
              style={{ transformOrigin: "50% 100%" }}
              className="absolute inset-0"
            >
              <Image
                src={IMAGES.doctorCutout}
                alt={`Portrait of ${DOCTOR.fullName}, ${DOCTOR.designation}`}
                fill
                preload
                sizes="(min-width: 1024px) 44vw, 80vw"
                className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_80%,transparent)] lg:[mask-image:linear-gradient(to_bottom,black_88%,rgb(0_0_0/0.6))]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
