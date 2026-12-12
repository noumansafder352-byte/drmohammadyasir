"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { EASE_OUT } from "@/lib/animations";

type FAQ = { readonly question: string; readonly answer: string };

/**
 * Accessible accordion of separate cards: native <button>s with aria-expanded/
 * aria-controls, labelled regions, and Up/Down/Home/End keyboard movement.
 */
export function FAQAccordion({ items }: { items: readonly FAQ[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    document.getElementById(`${baseId}-q-${keys[e.key]}`)?.focus();
  };

  return (
    <div className="grid gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const qId = `${baseId}-q-${i}`;
        const aId = `${baseId}-a-${i}`;
        return (
          <div
            key={item.question}
            className={`relative overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-500 ease-out-soft ${
              isOpen
                ? "border-teal/30 shadow-[0_22px_50px_-28px_rgb(10_42_71/0.35)]"
                : "border-navy/[0.07] hover:border-teal/25"
            }`}
          >
            {/* Accent bar that grows on the open card */}
            <span
              aria-hidden
              className={`absolute inset-y-0 left-0 w-[3px] origin-top bg-[linear-gradient(180deg,#1ebdd1,#166783)] transition-transform duration-500 ease-out-soft ${
                isOpen ? "scale-y-100" : "scale-y-0"
              }`}
            />
            <h3 className="m-0 font-display text-inherit">
              <button
                id={qId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={aId}
                onClick={() => setOpen(isOpen ? null : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group flex w-full cursor-pointer items-center gap-5 px-6 py-5 text-left outline-none focus-visible:bg-mist md:px-8 md:py-6"
              >
                <span
                  className={`flex-1 text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 md:text-[1.2rem] ${
                    isOpen ? "text-teal" : "text-navy group-hover:text-teal"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={`relative flex size-9 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ease-out-soft ${
                    isOpen
                      ? "rotate-180 bg-teal text-white"
                      : "bg-mist text-navy group-hover:bg-teal/10 group-hover:text-teal"
                  }`}
                >
                  <span className="absolute h-[1.5px] w-3 bg-current" />
                  <span
                    className={`absolute h-3 w-[1.5px] bg-current transition-transform duration-300 ease-out-soft ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={aId}
                  role="region"
                  aria-labelledby={qId}
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ height: { duration: 0.45, ease: EASE_OUT }, opacity: { duration: 0.3 } }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl px-6 pb-6 leading-relaxed md:pr-16 text-charcoal/75 md:px-8 md:pb-7">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
