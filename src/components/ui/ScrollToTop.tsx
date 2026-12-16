"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { Phone } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CONTACT } from "@/lib/constants";
import { EASE_OUT } from "@/lib/animations";

const SHOW_AFTER = 480; // px scrolled before the button appears
const R = 26; // progress ring radius (viewBox 60×60)

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M8 13V3M4 7l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Floating "Book an Appointment" pill: phone badge with a soft pulse,
 * teal fill that rises on hover, arrow that turns to point the way.
 */
function BookButton({ reduce }: { reduce: boolean }) {
  return (
    <MagneticButton strength={6} mode="attract" radius={30}>
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Book an appointment on WhatsApp – ${CONTACT.phoneDisplay} (opens in a new tab)`}
        className="group relative flex h-12 items-center gap-2.5 overflow-hidden rounded-full bg-white py-1.5 pl-1.5 pr-4 font-display text-[0.875rem] font-semibold text-navy shadow-[0_18px_40px_-14px_rgb(5_20_40/0.55)] ring-1 ring-navy/10 transition-[translate,scale] duration-500 ease-out-soft hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan sm:h-[3.25rem] sm:pr-5"
      >
        {/* Fill that rises on hover */}
        <span
          aria-hidden
          className="absolute inset-0 translate-y-full rounded-full bg-teal transition-transform duration-500 ease-out-soft group-hover:translate-y-0 group-focus-visible:translate-y-0"
        />

        {/* Phone badge with pulse */}
        <span aria-hidden className="relative flex size-9 shrink-0 items-center justify-center sm:size-10">
          {!reduce && (
            <motion.span
              className="absolute inset-0 rounded-full bg-teal"
              animate={{ scale: [1, 1.55], opacity: [0.45, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <span className="relative flex size-full items-center justify-center rounded-full bg-teal text-white transition-colors duration-500 group-hover:bg-white group-hover:text-teal">
            <Phone className="size-4 group-hover:animate-phone-ring" strokeWidth={2} />
          </span>
        </span>

        <span className="relative whitespace-nowrap transition-colors duration-500 group-hover:text-white">
          Book an Appointment
        </span>

      </a>
    </MagneticButton>
  );
}

/**
 * Fixed "back to top" control, bottom-right.
 * - Appears after the visitor scrolls past the first screen.
 * - A ring around the button fills with reading progress.
 * - Hover: cyan fill rises, arrow swaps upward; gentle magnetic pull on desktop.
 * - Click: smooth scroll to the top (instant when reduced motion is requested).
 */
export function ScrollToTop() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > SHOW_AFTER);
    if (y <= SHOW_AFTER) setLaunching(false);
  });

  const toTop = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="pointer-events-none fixed bottom-16 right-5 z-40 flex flex-col-reverse items-end gap-3 sm:bottom-20 sm:right-8 sm:gap-4">
    <AnimatePresence>
      {visible && (
        <motion.div
          key="book"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 40, filter: "blur(6px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: 40, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.08 }}
          className="pointer-events-auto"
        >
          <BookButton reduce={!!reduce} />
        </motion.div>
      )}
      {visible && (
        <motion.div
          key="to-top"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.6 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.6 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="pointer-events-auto"
        >
          <MagneticButton strength={8} mode="attract" radius={40}>
            <button
              type="button"
              onClick={toTop}
              aria-label="Scroll back to top"
              className="group relative flex size-12 cursor-pointer items-center justify-center rounded-full bg-navy/90 text-white shadow-[0_18px_40px_-14px_rgb(5_20_40/0.7)] ring-1 ring-white/10 backdrop-blur-md transition-[translate,scale] duration-500 ease-out-soft hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan sm:size-[3.25rem]"
            >
              {/* Progress ring */}
              <svg aria-hidden viewBox="0 0 60 60" className="absolute inset-0 size-full -rotate-90">
                <circle cx="30" cy="30" r={R} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="2" />
                <motion.circle
                  cx="30"
                  cy="30"
                  r={R}
                  fill="none"
                  stroke="var(--color-cyan)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength: progress }}
                />
              </svg>

              {/* Fill that rises on hover */}
              <span aria-hidden className="absolute inset-[5px] overflow-hidden rounded-full">
                <span className="absolute inset-0 translate-y-full rounded-full bg-cyan transition-transform duration-500 ease-out-soft group-hover:translate-y-0 group-focus-visible:translate-y-0" />
              </span>

              {/* Arrow: slides out the top while a second one rises in */}
              <motion.span
                aria-hidden
                animate={launching && !reduce ? { y: [0, -6, 0] } : { y: 0 }}
                transition={launching ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
                className="relative flex size-5 items-center justify-center overflow-hidden transition-colors duration-500 group-hover:text-navy group-focus-visible:text-navy"
              >
                <Arrow className="size-4 transition-transform duration-500 ease-out-soft group-hover:-translate-y-6" />
                <Arrow className="absolute size-4 translate-y-6 transition-transform duration-500 ease-out-soft group-hover:translate-y-0" />
              </motion.span>
            </button>
          </MagneticButton>
        </motion.div>
      )}
    </AnimatePresence>
    </div>
  );
}
