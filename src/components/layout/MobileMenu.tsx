"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { MAIN_NAV } from "@/lib/navigation";
import { CONTACT } from "@/lib/constants";
import { EASE_OUT } from "@/lib/animations";

type MobileMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  active: string;
  solid: boolean;
  /** Extra classes for the toggle button only (never the drawer). */
  shiftClassName?: string;
  /** Called once the drawer has fully slid out after closing. */
  onExitComplete?: () => void;
};

const DRAWER_EASE = [0.77, 0, 0.18, 1] as const;

/**
 * Site menu for every screen size: a hamburger toggle that opens a drawer
 * sliding in from the left, over a dimmed backdrop.
 */
export function MobileMenu({ open, onOpenChange, active, solid, shiftClassName = "", onExitComplete }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Lock scroll, close on Escape, keep focus inside the open menu.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = [
          toggleRef.current,
          ...panelRef.current.querySelectorAll<HTMLElement>("a[href], button"),
        ].filter(Boolean) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  const close = () => onOpenChange(false);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => onOpenChange(!open)}
        className={`group relative z-[70] flex cursor-pointer items-center transition-[color,translate] duration-700 ease-out-soft ${
          solid ? "text-navy" : "text-white"
        } ${shiftClassName}`}
      >
        <span
          className={`relative flex size-11 items-center justify-center rounded-xl transition-[background-color,color] duration-500 ease-out-soft sm:size-12 ${
            open
              ? "bg-navy/45"
              : solid
                ? "bg-navy/[0.12] group-hover:bg-navy group-hover:text-white"
                : "bg-navy/40 group-hover:bg-white group-hover:text-navy"
          }`}
        >
          <span aria-hidden className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-all duration-500 ease-out-soft ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current transition-all duration-500 ease-out-soft ${
                open ? "w-0 opacity-0" : "w-3 opacity-100 group-hover:w-5"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] rounded-full bg-current transition-all duration-500 ease-out-soft ${
                open ? "top-1/2 w-5 -translate-y-1/2 -rotate-45" : "bottom-0 w-4 group-hover:w-5"
              }`}
            />
          </span>
        </span>
      </button>

      <AnimatePresence onExitComplete={onExitComplete}>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              aria-hidden
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="fixed inset-0 z-[60] bg-navy/55 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              id="site-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.7, ease: DRAWER_EASE }}
              className="fixed inset-y-0 left-0 z-[65] flex w-full flex-col overflow-y-auto bg-[linear-gradient(160deg,#16728b_0%,#0f4a68_45%,#0a2a47_100%)] px-6 pb-10 pt-32 text-white shadow-[30px_0_60px_-30px_rgb(0_0_0/0.5)] sm:max-w-[30rem] sm:px-10 lg:max-w-[34rem] lg:px-12"
            >
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_0%_0%,rgb(255_255_255/0.1),transparent_70%)]" />

              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: EASE_OUT }}
                className="relative flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/60"
              >
                <span aria-hidden className="h-px w-8 bg-cyan" />
                Navigation
              </motion.p>

              <nav aria-label="Site" className="relative mt-6 flex-1">
                <ul>
                  {MAIN_NAV.map((item, i) => {
                    const isActive = active === item.sectionId;
                    return (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: -32 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.07, duration: 0.6, ease: EASE_OUT }}
                        className="border-b border-white/10"
                      >
                        <Link
                          href={item.href}
                          onClick={close}
                          aria-current={isActive ? "true" : undefined}
                          className="group/link flex items-center justify-between py-3.5 font-serif text-[1.5rem] font-medium leading-none sm:text-[1.625rem]"
                        >
                          <span className="flex items-center">
                            <span
                              aria-hidden
                              className={`h-[2px] rounded-full bg-cyan transition-all duration-500 ease-out-soft ${
                                isActive ? "mr-3 w-5" : "mr-0 w-0 group-hover/link:mr-3 group-hover/link:w-5"
                              }`}
                            />
                            <span
                              className={`transition-[color,translate] duration-500 ease-out-soft ${
                                isActive ? "text-white" : "text-white/70 group-hover/link:text-white"
                              }`}
                            >
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            className="size-5 -translate-x-2 text-cyan opacity-0 transition-all duration-500 ease-out-soft group-hover/link:translate-x-0 group-hover/link:opacity-100"
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6, ease: EASE_OUT }}
                className="relative mt-12 space-y-6"
              >
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-white font-display text-base font-semibold text-navy transition-colors duration-300 hover:bg-cyan hover:text-white"
                >
                  <Phone aria-hidden className="size-4" />
                  Book Appointment: {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 text-sm leading-relaxed text-white/65 transition-colors hover:text-white"
                >
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
                  {CONTACT.addressFull}
                </a>
                <SocialIcons variant="large" />
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
