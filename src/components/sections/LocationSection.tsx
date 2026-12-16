"use client";

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CONTACT } from "@/lib/constants";
import { SECTION_IDS } from "@/lib/navigation";

function ClinicMap() {
  return (
    <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[1.75rem] sm:min-h-[28rem]">
      <iframe
        title="Map showing the clinic at Avalon Plaza, Mall Road, Saddar, Rawalpindi"
        src={CONTACT.mapEmbedUrl}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        // Third-party frame: allow only what the map needs (its scripts, and
        // "View larger map" opening in a new tab). No top-page navigation, forms or downloads.
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        allowFullScreen
      />
    </div>
  );
}

export function LocationSection() {
  return (
    <section id={SECTION_IDS.contact} aria-labelledby="location-title" className="section-y bg-white">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="location-title" className="text-display-md font-semibold">
              Professional Medical Care in the Heart of Rawalpindi
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="mt-7 space-y-4 text-[1.0625rem] leading-relaxed text-charcoal/80">
            <p>Visit our clinic conveniently located at Avalon Plaza, Mall Road, Saddar, Rawalpindi.</p>
            <p>We welcome patients seeking professional medical consultation and personalised healthcare guidance.</p>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <MagneticButton strength={5} className="w-full sm:w-auto">
              <Button href={CONTACT.directionsUrl} className="w-full sm:w-auto">
                Get Directions
              </Button>
            </MagneticButton>
            <Button
              href={CONTACT.phoneHref}
              variant="outline-dark"
              icon={<Phone aria-hidden className="size-4" />}
              className="w-full sm:w-auto"
            >
              Call {CONTACT.phoneDisplay}
            </Button>
          </Reveal>
        </div>

        <ClipReveal from="up" className="lg:col-span-7 lg:col-start-6 lg:pl-6">
          <ClinicMap />
        </ClipReveal>
      </div>
    </section>
  );
}
