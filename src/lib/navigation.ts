/**
 * Navigation map.
 *
 * Phase 1 ships the Home page only, so "About Us", "Services" and
 * "Contact Us" resolve to the matching homepage sections. When the
 * dedicated pages are built (src/app/about/page.tsx, etc.), change the
 * values in PAGES below to "/about/", "/services/" and "/contact/" – every
 * header, footer and CTA link reads from here, so nothing else needs editing.
 */
export const PAGES = {
  home: "/",
  about: "/#about",
  services: "/#services",
  contact: "/#contact",
} as const;

/** Homepage section ids, used for in-page anchors and active nav state. */
export const SECTION_IDS = {
  hero: "top",
  introduction: "introduction",
  about: "about",
  services: "services",
  expertise: "medical-expertise",
  whyChoose: "why-choose",
  contact: "contact",
  testimonials: "patient-experiences",
  faq: "faq",
  appointment: "appointment",
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Section id that marks this item active while scrolling the homepage. */
  sectionId: string;
};

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: PAGES.home, sectionId: SECTION_IDS.hero },
  { label: "About Us", href: PAGES.about, sectionId: SECTION_IDS.about },
  { label: "Services", href: PAGES.services, sectionId: SECTION_IDS.services },
  { label: "Contact Us", href: PAGES.contact, sectionId: SECTION_IDS.contact },
];
