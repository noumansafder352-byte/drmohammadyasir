import Image from "next/image";
import { Bone, Droplet, HeartPulse, Microscope, Stethoscope, Thermometer, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/constants";
import { PAGES, SECTION_IDS } from "@/lib/navigation";

const ICONS: Record<(typeof SERVICES)[number]["icon"], LucideIcon> = {
  "heart-pulse": HeartPulse,
  thermometer: Thermometer,
  bone: Bone,
  droplet: Droplet,
  stethoscope: Stethoscope,
  microscope: Microscope,
};

/** Bento placement (desktop): two feature tiles, four compact tiles. */
const LAYOUT = [
  { tile: "sm:col-span-2 lg:col-span-2 lg:row-span-2", feature: true },
  { tile: "lg:col-start-3 lg:row-start-1", feature: false },
  { tile: "lg:col-start-4 lg:row-start-1", feature: false },
  { tile: "sm:col-span-2 lg:col-span-2 lg:col-start-3 lg:row-span-2 lg:row-start-2", feature: true },
  { tile: "lg:col-start-1 lg:row-start-3", feature: false },
  { tile: "lg:col-start-2 lg:row-start-3", feature: false },
];

export function ServicesSection() {
  return (
    <section
      id={SECTION_IDS.services}
      aria-labelledby="services-title"
      className="section-y relative isolate overflow-hidden bg-navy text-white"
    >
      {/* Background: calm, solid deep navy with a fine top rule */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0b2540]" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
      </div>

      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2 id="services-title" className="text-display-md font-semibold text-white">
              Comprehensive Medical Consultation &amp; Care
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[1.0625rem] leading-relaxed text-white/70">
              Professional medical consultation and support for a range of general medical conditions.
            </p>
            <Button href={PAGES.services} variant="outline-light" className="mt-7">
              View All Services
            </Button>
          </Reveal>
        </div>

        <ul
          aria-label="Medical services"
          className="mt-14 grid auto-rows-[19rem] gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:grid-rows-[repeat(3,16.5rem)] lg:gap-5 xl:grid-rows-[repeat(3,17rem)]"
        >
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            const { tile, feature } = LAYOUT[i];
            return (
              <li key={service.title} className={tile}>
                <Reveal delay={(i % 3) * 0.08} y={40} className="h-full">
                  <article
                    tabIndex={0}
                    className="group relative h-full overflow-hidden rounded-[1.75rem] bg-dark-blue outline-none ring-1 ring-white/10 transition-[translate,box-shadow] duration-700 ease-out-soft hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_40px_70px_-30px_rgb(0_0_0/0.6),0_0_0_1px_rgb(30_189_209/0.55)] focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes={feature ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.07] group-focus-visible:scale-[1.07]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_42_71/0.1)_0%,rgb(10_42_71/0.35)_45%,rgb(10_42_71/0.94)_100%)]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(160deg,rgb(30_135_155/0.35),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    {/* Compact tiles: deepen the image on hover so the revealed description stays legible */}
                    {!feature && (
                      <div
                        aria-hidden
                        className="absolute inset-0 hidden bg-navy/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
                      />
                    )}

                    {/* Glass icon chip */}
                    <span
                      aria-hidden
                      className={`absolute left-5 top-5 flex size-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 text-white backdrop-blur-md transition-[color,background-color,border-color,opacity,translate] duration-500 ease-out-soft group-hover:border-cyan group-hover:bg-cyan group-hover:text-navy lg:left-6 lg:top-6 ${
                        feature ? "" : ""
                      }`}
                    >
                      <Icon className="size-5" strokeWidth={1.7} />
                    </span>

                    {/* Service number */}
                    <span
                      aria-hidden
                      className={`absolute right-5 top-6 font-display text-sm font-semibold tracking-[0.12em] text-white/70 transition-[opacity,translate] duration-500 ease-out-soft lg:right-6 lg:top-7 ${
                        feature ? "" : ""
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className={`absolute inset-x-0 bottom-0 ${feature ? "p-7 lg:p-8" : "p-6"}`}>
                      <h3
                        className={`font-display font-semibold leading-tight tracking-[-0.02em] text-white ${
                          feature ? "max-w-md text-2xl lg:text-[1.75rem]" : "text-xl lg:text-lg"
                        }`}
                      >
                        {service.title}
                      </h3>
                      {feature ? (
                        <p className="mt-3 max-w-md leading-relaxed text-white/80 lg:text-[1.0625rem]">
                          {service.description}
                        </p>
                      ) : (
                        <div className="grid transition-[grid-template-rows] duration-500 ease-out-soft lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
                          <div className="overflow-hidden">
                            <p className="pt-2.5 text-[0.9rem] leading-relaxed text-white/85 lg:line-clamp-3 lg:pt-2 lg:text-[0.85rem] lg:leading-normal">{service.description}</p>
                          </div>
                        </div>
                      )}
                      <span
                        aria-hidden
                        className={`${feature ? "mt-5" : "mt-5 lg:mt-4"} block h-px w-10 bg-cyan transition-[width] duration-700 ease-out-soft group-hover:w-24`}
                      />
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
