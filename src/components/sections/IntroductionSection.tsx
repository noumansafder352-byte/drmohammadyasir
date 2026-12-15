import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { EcgLine } from "@/components/ui/EcgLine";
import { DOCTOR, IMAGES } from "@/lib/constants";
import { PAGES, SECTION_IDS } from "@/lib/navigation";

export function IntroductionSection() {
  return (
    <section
      id={SECTION_IDS.introduction}
      aria-labelledby="intro-title"
      className="section-y relative overflow-hidden bg-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(30_189_209/0.09),transparent)]"
      />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Statement panel with heartbeat trace */}
        <div className="lg:col-span-5">
          <ClipReveal
            from="left"
            className="relative flex min-h-[24rem] flex-col overflow-hidden rounded-[2rem] rounded-tr-[7rem] bg-navy p-8 sm:min-h-[28rem] sm:p-10 lg:min-h-[34rem]"
          >
            <Image
              src={IMAGES.consultation}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(150deg,rgb(22_114_139/0.86)_0%,rgb(15_74_104/0.84)_45%,rgb(10_42_71/0.93)_100%)]"
            />
            <div aria-hidden className="hatch absolute inset-0 opacity-60" />
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              className="pointer-events-none absolute -right-10 -top-10 size-56 text-white/[0.06]"
            >
              <path
                d="M38 8h24v30h30v24H62v30H38V62H8V38h30z"
                fill="currentColor"
              />
            </svg>

            <span aria-hidden className="relative block h-px w-12 bg-cyan" />
            <p className="relative mt-8 max-w-[17ch] font-serif text-[2.2rem] font-medium italic leading-[1.12] text-white sm:text-[2.8rem]">
              Your health deserves experienced medical attention and
              personalised care.
            </p>

            <EcgLine className="relative -mx-8 mt-auto h-24 w-[calc(100%+4rem)] text-white/35 sm:-mx-10 sm:w-[calc(100%+5rem)]" />
          </ClipReveal>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <h2 id="intro-title" className="text-display-lg font-semibold">
              Dedicated to Your Health and Well-Being
            </h2>
          </Reveal>
          <Reveal
            delay={0.08}
            className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-charcoal/80"
          >
            <p>
              {DOCTOR.fullName} is a qualified Medical Specialist with over 36+
              years of experience in military and clinical medicine and a
              distinguished background in healthcare. His professional
              experience includes serving as a Classified Medical Specialist at
              PEMH and former Personal Physician to the President of Pakistan.
            </p>
            <p>
              With a patient-focused approach, he provides professional medical
              consultations, careful clinical assessments, and healthcare
              guidance to support better health outcomes.
            </p>
          </Reveal>

          <Reveal delay={0.14} className="mt-10">
            <Button href={PAGES.about}>Explore More</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
