"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { DOCTOR } from "@/lib/constants";
import { SECTION_IDS } from "@/lib/navigation";

export function DoctorProfileSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Gentle zoom-out anchored at the top, so the portrait's head is never cropped.
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <section
      ref={ref}
      id={SECTION_IDS.about}
      aria-labelledby="profile-title"
      className="section-y relative overflow-hidden bg-mist"
    >
      <div className="container-site">
        <Reveal>
          <h2
            id="profile-title"
            className="font-serif text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.01em] text-navy sm:text-[3.3rem] lg:text-[3.9rem]"
          >
            <span className="mb-1 block font-display text-[0.95rem] font-semibold tracking-[0.02em] text-teal sm:text-base">
              {DOCTOR.rank}
            </span>
            {DOCTOR.shortName}
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-5 font-display text-lg font-semibold text-charcoal">
            {DOCTOR.qualifications.join(" | ")}
            <span className="mt-1 block font-medium text-charcoal/65">
              {DOCTOR.designation}
            </span>
          </p>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Portrait */}
          <div className="relative lg:col-span-5">
            <ClipReveal
              from="iris"
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem]"
            >
              <motion.div
                style={{ scale: imageScale, transformOrigin: "50% 0%" }}
                className="absolute inset-0"
              >
                <PortraitFrame sizes="(min-width: 1024px) 38vw, 90vw" />
              </motion.div>
            </ClipReveal>
          </div>

          {/* Profile copy */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-teal/20 bg-white p-6 pl-8">
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan to-teal"
                />
                <p className="text-xs font-medium text-teal">
                  Distinguished appointment
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-navy">
                  {DOCTOR.distinction}
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.14}
              className="mt-9 space-y-5 text-[1.0625rem] leading-relaxed text-charcoal/80"
            >
              <p>
                With over 36+ years of experience in military and clinical
                medicine, {DOCTOR.fullName} brings extensive professional
                experience and specialist medical knowledge to patient care. His
                background includes serving as a Classified Medical Specialist
                at PEMH and as the Personal Physician to the President of
                Pakistan.
              </p>
              <p>
                Holding qualifications in MBBS, FCPS Medicine, and CHPE, he is
                committed to providing thorough medical consultations,
                personalised healthcare guidance, and professional attention to
                every patient.
              </p>
              <p>
                His approach is centred on understanding individual health
                concerns, supporting informed medical decisions, and promoting
                better long-term health and well-being.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10">
              <Button href={`#${SECTION_IDS.whyChoose}`}>
                Discover Dr. Yasir&apos;s Professional Background
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
