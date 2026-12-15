import Link from "next/link";
import { ArrowUp, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { MAIN_NAV, PAGES, SECTION_IDS } from "@/lib/navigation";
import { CONTACT, DOCTOR, SERVICES } from "@/lib/constants";

// First four services only; the last two are left out of the footer.
const MEDICAL_LINKS = SERVICES.slice(0, 4).map((s) => s.title);

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center text-white/80 transition-colors duration-300 hover:text-white"
    >
      <span
        aria-hidden
        className="mr-0 h-px w-0 bg-cyan transition-all duration-300 ease-out-soft group-hover:mr-2 group-hover:w-3"
      />
      {children}
    </Link>
  );
}

function ColumnTitle({ id, children }: { id?: string; children: string }) {
  return (
    <h2
      id={id}
      className="font-display text-lg font-semibold tracking-[-0.01em] text-white"
    >
      {children}
      <span aria-hidden className="mt-3 flex items-center gap-1.5">
        <span className="h-[3px] w-8 rounded-full bg-cyan" />
        <span className="h-[3px] w-2 rounded-full bg-cyan/50" />
      </span>
    </h2>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#1f8ca0_0%,#16728b_32%,#0f4a68_66%,#0a2a47_100%)] text-white">
      {/* Same atmosphere as the hero: soft top-left sheen, deepening toward the base. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_0%,rgb(255_255_255/0.08),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/50 to-transparent" />
      </div>

      <div className="container-site">
        {/* Statement band */}
        <div className="relative border-b border-white/15 py-10 lg:py-14">
          <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-white">
            <span aria-hidden className="h-px w-10 bg-white" />
            {DOCTOR.rank} {DOCTOR.shortName}
          </p>
          <p className="mt-4 font-serif text-[clamp(2rem,1rem+2.2vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-white xl:whitespace-nowrap">
            Expert Medical Care.{" "}
            <span className="bg-[linear-gradient(90deg,#7fe3f0_0%,#ffffff_100%)] bg-clip-text italic text-transparent">
              Experience You Can Trust.
            </span>
          </p>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:flex lg:justify-between lg:gap-12">
          <div className="sm:col-span-2 lg:max-w-sm">
            <Link
              href="/"
              aria-label={`${DOCTOR.shortName} – home`}
              className="inline-block w-[220px] sm:w-[240px]"
            >
              <Logo variant="white" className="w-full" />
            </Link>
            <p className="mt-7 max-w-sm leading-relaxed text-white/75">
              {DOCTOR.fullName} is a qualified Medical Specialist committed to
              professional medical consultation and patient-focused healthcare.
            </p>
            <SocialIcons variant="large" className="mt-8" />
          </div>

          <nav aria-labelledby="footer-quick" className="lg:shrink-0">
            <ColumnTitle id="footer-quick">Quick Links</ColumnTitle>
            <ul className="mt-6 space-y-3.5">
              {MAIN_NAV.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-medical" className="lg:max-w-[15rem]">
            <ColumnTitle id="footer-medical">Medical Information</ColumnTitle>
            <ul className="mt-6 space-y-3.5">
              {MEDICAL_LINKS.map((label) => (
                <li key={label}>
                  <FooterLink href={PAGES.services}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:max-w-[19rem]">
            <ColumnTitle>Visit the Clinic</ColumnTitle>
            <address className="mt-6 not-italic">
              <a
                href={CONTACT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer external"
                title="Open in Google Maps"
                className="group flex items-start gap-3"
              >
                <MapPin
                  aria-hidden
                  className="mt-1 size-4 shrink-0 text-cyan"
                />
                <span className="leading-relaxed text-white/80 transition-colors duration-300 group-hover:text-white">
                  {CONTACT.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </a>
              <a
                href={CONTACT.phoneHref}
                className="group mt-4 flex items-center gap-3"
              >
                <Phone aria-hidden className="size-4 shrink-0 text-cyan" />
                <span className="text-white/80 transition-colors duration-300 group-hover:text-white">
                  {CONTACT.phoneDisplay}
                </span>
              </a>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/15 py-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {DOCTOR.fullName}. All Rights Reserved.</p>
          <a
            href={`#${SECTION_IDS.hero}`}
            className="group inline-flex items-center gap-3 self-start font-medium text-white/80 transition-colors hover:text-white md:self-auto"
          >
            Back to top
            <span className="flex size-9 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-navy">
              <ArrowUp aria-hidden className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
