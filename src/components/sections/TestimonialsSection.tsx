"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { DOCTOR, TESTIMONIALS } from "@/lib/constants";
import { EASE_OUT } from "@/lib/animations";
import { SECTION_IDS } from "@/lib/navigation";

const DURATION = 8; // seconds per quote

export function TestimonialsSection() {
  const count = TESTIMONIALS.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const running = inView && !paused && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), DURATION * 1000);
    return () => clearTimeout(t);
  }, [running, index, count]);

  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const item = TESTIMONIALS[index];
  const words = item.quote.split(" ");

  return (
    <section
      id={SECTION_IDS.testimonials}
      aria-labelledby="testimonials-title"
      className="section-y relative isolate overflow-hidden bg-navy text-white"
    >
      {/* Background: calm, solid deep navy with a fine top rule */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0b2540]" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
      </div>

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Heading column */}
        <div className="lg:col-span-4">
          <Reveal>
            <p className="flex items-center gap-3 text-sm font-medium text-cyan">
              <span aria-hidden className="h-px w-8 bg-cyan" />
              Patient Experiences
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="testimonials-title" className="text-display-md mt-5 font-semibold text-white">
              Trusted Care. Meaningful Patient Experiences.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-white/70">
              Patient confidence and satisfaction are important parts of a positive healthcare experience. Discover what
              patients have to say about their consultations and experience with {DOCTOR.fullName}.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex gap-3">
              {[
                { step: -1, label: "Previous testimonial", Icon: ArrowLeft },
                { step: 1, label: "Next testimonial", Icon: ArrowRight },
              ].map(({ step, label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => go(step)}
                  aria-label={label}
                  className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-cyan hover:bg-cyan hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <Icon className="size-[1.1rem]" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Quote stage */}
        <Reveal delay={0.1} className="min-w-0 lg:col-span-8">
          <div
            ref={ref}
            role="region"
            aria-roledescription="carousel"
            aria-label="Patient feedback"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className="relative overflow-hidden rounded-[2rem] rounded-tl-[6rem] border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:p-14"
          >

            <div className="relative">
              <svg aria-hidden viewBox="0 0 64 48" className="h-10 w-auto text-cyan md:h-12">
                <path
                  fill="currentColor"
                  d="M0 48V28.6C0 12.9 8.5 3.4 25.4 0l2.4 5.6C19.6 8 15.4 13 15 20.5h11.4V48H0Zm36.6 0V28.6C36.6 12.9 45 3.4 62 0l2 5.6c-8.2 2.4-12.4 7.4-12.8 14.9H63V48H36.6Z"
                />
              </svg>

              <div className="mt-8 min-h-[17rem] sm:min-h-[12rem] md:min-h-[12.5rem]" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.figure
                    key={index}
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${count}`}
                    exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                  >
                    <blockquote className="font-serif text-[1.7rem] font-medium italic leading-[1.32] text-white md:text-[2.3rem] md:leading-[1.28]">
                      <p>
                        {words.map((w, i) => (
                          <motion.span
                            key={i}
                            className="inline-block whitespace-pre"
                            initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.5, delay: i * 0.035, ease: EASE_OUT }}
                          >
                            {w + (i < words.length - 1 ? " " : "")}
                          </motion.span>
                        ))}
                      </p>
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4 text-sm font-medium text-white/60">
                      <span aria-hidden className="h-px w-10 bg-cyan" />
                      <span className="text-white">{item.name}</span>
                      <span className="text-white/40">{item.attribution}</span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* Selector tabs with auto-advance progress */}
              <div className="mt-8 hidden gap-3 border-t border-white/10 pt-6 sm:grid sm:grid-cols-3" role="tablist" aria-label="Choose a testimonial">
                {TESTIMONIALS.map((t, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Feedback from ${t.name}`}
                      onClick={() => setIndex(i)}
                      className="group relative cursor-pointer overflow-hidden rounded-xl px-4 pb-4 pt-5 text-left transition-colors duration-300 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-cyan"
                    >
                      <span aria-hidden className="absolute inset-x-4 top-0 h-[2px] overflow-hidden rounded-full bg-white/10">
                        {active && (
                          <motion.span
                            key={`${index}-${running}`}
                            className="absolute inset-y-0 left-0 bg-cyan"
                            initial={{ width: running ? "0%" : "100%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: running ? DURATION : 0, ease: "linear" }}
                          />
                        )}
                      </span>
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className={`flex size-10 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold transition-colors duration-300 ${
                            active ? "bg-cyan text-navy" : "bg-white/10 text-white/60 group-hover:bg-white/15"
                          }`}
                        >
                          {t.name.charAt(0)}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block truncate text-[0.95rem] font-semibold transition-colors duration-300 ${
                              active ? "text-white" : "text-white/55 group-hover:text-white/80"
                            }`}
                          >
                            {t.name}
                          </span>
                          <span className="block text-xs text-white/40">{t.attribution}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
