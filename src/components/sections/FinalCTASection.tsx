import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT, DOCTOR } from "@/lib/constants";
import { SECTION_IDS } from "@/lib/navigation";

const STEPS = [
  { title: "Call the clinic", text: `Speak to us on ${CONTACT.phoneDisplay}.` },
  { title: "Choose a suitable time", text: "We will arrange your consultation with the doctor." },
  { title: "Visit the clinic", text: "Avalon Plaza, Mall Road, Saddar, Rawalpindi." },
];

export function FinalCTASection() {
  return (
    <section id={SECTION_IDS.appointment} aria-labelledby="cta-title" className="section-y bg-mist">
      <div className="container-site">
        <Reveal y={40}>
          <div className="grid overflow-hidden rounded-[2rem] bg-navy text-white lg:grid-cols-12">
            {/* Message and credentials */}
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="flex items-center gap-3 text-sm font-medium text-cyan">
                <span aria-hidden className="h-px w-8 bg-cyan" />
                Book a Consultation
              </p>
              <h2 id="cta-title" className="text-display-md mt-5 max-w-xl font-semibold text-white">
                Your Health Deserves Experienced Medical Attention
              </h2>
              <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-white/70">
                Take the first step towards better health with professional medical consultation from{" "}
                {DOCTOR.fullName}. Contact us today to schedule your appointment.
              </p>
            </div>

            {/* Booking panel */}
            <div className="p-3 lg:col-span-5">
              <div className="flex h-full flex-col rounded-[1.5rem] bg-white p-6 text-charcoal sm:p-8">
                <p className="font-display text-lg font-semibold text-navy">How to book</p>

                <ol className="mt-5 space-y-4">
                  {STEPS.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span
                        aria-hidden
                        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm font-semibold text-teal"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-navy">{step.title}</p>
                        <p className="mt-0.5 text-[0.95rem] leading-relaxed text-charcoal/70">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <a
                  href={CONTACT.phoneHref}
                  className="group mt-6 flex items-center gap-4 border-y border-line py-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                    <Phone aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-charcoal/55">Call to book</span>
                    <span className="block font-display text-2xl font-semibold tracking-[-0.01em] text-navy transition-colors group-hover:text-teal">
                      {CONTACT.phoneDisplay}
                    </span>
                  </span>
                </a>

                <div className="mt-6">
                  <MagneticButton strength={5} className="w-full">
                    <Button href={CONTACT.whatsappHref} className="w-full">
                      Book Appointment
                    </Button>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
