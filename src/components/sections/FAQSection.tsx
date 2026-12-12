import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT, FAQS } from "@/lib/constants";
import { PAGES, SECTION_IDS } from "@/lib/navigation";

export function FAQSection() {
  return (
    <section
      id={SECTION_IDS.faq}
      aria-labelledby="faq-title"
      className="section-y relative isolate overflow-hidden bg-[linear-gradient(180deg,#eef6f8_0%,#f6fafb_55%,#ffffff_100%)]"
    >
      {/* Soft teal wash and a faint dot grid behind the questions */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(30_189_209/0.14),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(10_42_71/0.06)_1px,transparent_1px)] bg-[size:26px_26px] [mask-image:radial-gradient(50%_60%_at_70%_45%,black,transparent)]" />
      </div>

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="faq-title"
              label="Have Questions?"
              title="Frequently Asked Questions"
              size="md"
              intro="Find answers to common questions about medical consultations, appointments, and visiting our clinic in Rawalpindi."
            />

            <Reveal delay={0.14} className="mt-10">
              <div className="relative overflow-hidden rounded-[1.75rem] rounded-br-[4.5rem] bg-[linear-gradient(150deg,#1e879b_0%,#166783_50%,#0a2a47_100%)] p-7 text-white sm:p-8">
                <div aria-hidden className="absolute inset-0 hatch opacity-50" />
                <div className="relative">
                  <span className="flex size-12 items-center justify-center rounded-full bg-white/12 ring-1 ring-white/20">
                    <Phone className="size-5 text-cyan" aria-hidden />
                  </span>
                  <p className="mt-6 text-white/75">Still have questions? Call the clinic.</p>
                  <a
                    href={CONTACT.phoneHref}
                    className="mt-2 inline-block font-display text-[1.75rem] font-semibold leading-tight tracking-tight tabular-nums text-white transition-colors duration-300 hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                  <div className="mt-7">
                    <Button href={PAGES.contact} variant="outline-light">
                      Contact Us
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6 xl:col-span-8 xl:col-start-5 xl:pl-6">
          <FAQAccordion items={FAQS} />
        </Reveal>
      </div>
    </section>
  );
}
