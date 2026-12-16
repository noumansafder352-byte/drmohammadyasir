"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MobileMenu } from "./MobileMenu";
import { MAIN_NAV } from "@/lib/navigation";
import { CONTACT } from "@/lib/constants";

/** Tracks which homepage section is currently under the header. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const NAV_SECTION_IDS = MAIN_NAV.map((n) => n.sectionId);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpenState] = useState(false);
  // True from the moment the menu opens until its drawer has fully slid out.
  const [menuShown, setMenuShown] = useState(false);
  const setMenuOpen = useCallback((open: boolean) => {
    setMenuOpenState(open);
    if (open) setMenuShown(true);
  }, []);
  const onMenuExitComplete = useCallback(() => setMenuShown(false), []);
  const active = useActiveSection(NAV_SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // "Solid" = white bar with the standard logo. Over the navy hero, or while
  // the navy mobile menu is open, the header stays transparent with the white logo.
  // It waits for the drawer to finish sliding out: the solid style's backdrop-blur
  // would otherwise trap the fixed drawer inside the header and cut it off mid-close.
  const solid = scrolled && !menuShown;
  const showTopBar = !scrolled && !menuOpen;
  const shift = menuOpen ? "lg:translate-x-[calc(max(0px,(100vw_-_84rem)/2)*-1)]" : "";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500 ease-out-soft ${
        solid
          ? "bg-white/95 shadow-[0_1px_0_0_var(--color-line),0_12px_30px_-24px_rgb(10_42_71/0.45)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>

      {/* Top bar: contact details left, social profiles right. Folds away once the page scrolls. */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft ${
          showTopBar ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        inert={!showTopBar}
      >
        <div className="overflow-hidden">
          <div className="border-b border-white/12">
            <div className="container-site flex h-10 items-center justify-between gap-4 text-[0.8125rem] text-white/80 sm:h-11">
              <div className="flex min-w-0 items-center gap-6">
                <a href={CONTACT.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
                  <Phone aria-hidden className="size-3.5 text-cyan" />
                  <span className="whitespace-nowrap font-medium">{CONTACT.phoneDisplay}</span>
                </a>
                <span aria-hidden className="hidden h-3.5 w-px bg-white/20 md:block" />
                <p className="hidden min-w-0 items-center gap-2 md:flex">
                  <MapPin aria-hidden className="size-3.5 shrink-0 text-cyan" />
                  <span className="truncate">{CONTACT.addressShort}</span>
                </p>
              </div>
              <SocialIcons className="-mr-1.5 shrink-0" />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`container-site flex items-center justify-between gap-4 transition-[height] duration-500 ease-out-soft ${
          solid ? "h-20 lg:h-[5.75rem]" : "h-20 lg:h-24"
        }`}
      >
        {/* Left: menu toggle (the drawer slides in from the left) with the logo beside it */}
        {/* While the menu is open on wide screens, the pieces slide left to line up with the drawer's content.
            The shift is applied to each piece, never to this wrapper: a translated ancestor would trap the
            fixed-position drawer inside it. */}
        <div className="relative z-[70] flex min-w-0 items-center gap-3 py-1.5 pl-1.5 pr-5 sm:gap-4 sm:pr-7">
          {/* Shared pill surface. A separate layer, so it stays above the open drawer. */}
          <span
            aria-hidden
            className={`absolute inset-0 z-[66] rounded-2xl border transition-[background-color,border-color,translate] duration-700 ease-out-soft ${
              solid ? "border-navy/12 bg-navy/[0.03]" : "border-white/25 bg-white/[0.06]"
            } ${shift}`}
          />

          <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} active={active} solid={solid} shiftClassName={shift} onExitComplete={onMenuExitComplete} />

          <span
            aria-hidden
            className={`relative z-[70] h-8 w-px transition-[translate] duration-700 ease-out-soft ${solid ? "bg-navy/12" : "bg-white/20"} ${shift}`}
          />

          <Link
            href="/"
            aria-label="Dr. Muhammad Yasir – home"
            className={`relative z-[70] block w-[140px] shrink-0 transition-[translate,width] duration-700 ease-out-soft sm:w-[180px] ${
              solid ? "lg:w-[215px]" : "lg:w-[220px]"
            } ${shift}`}
          >
          <Logo
            variant="white"
            priority
            className={`w-full transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`}
          />
          <Logo
            variant="standard"
            className={`absolute inset-0 w-full transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`}
          />
          </Link>
        </div>

        {/* Right: appointment button on desktop */}
        <div className="flex shrink-0 items-center">
          <div className="hidden lg:block">
            <MagneticButton strength={5}>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full bg-teal px-6 font-display text-[0.95rem] font-semibold text-white shadow-[0_10px_24px_-14px_rgb(30_135_155/0.8)] transition-[background-color,translate,box-shadow] duration-500 ease-out-soft hover:bg-deep-teal hover:shadow-[0_16px_30px_-14px_rgb(22_103_131/0.85)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                Book Appointment
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </header>
  );
}
