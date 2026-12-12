import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id?: string;
  /** Optional label – only used where the content brief specifies one. */
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  size?: "lg" | "md";
  className?: string;
};

export function SectionHeading({
  id,
  label,
  title,
  intro,
  tone = "dark",
  size = "lg",
  className = "",
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div className={className}>
      {label && (
        <Reveal y={10}>
          <p className={`label-caps mb-5 flex items-center gap-3 ${light ? "text-cyan" : "text-teal"}`}>
            <span aria-hidden className="h-px w-8 bg-current" />
            {label}
          </p>
        </Reveal>
      )}
      <Reveal>
        <h2
          id={id}
          className={`${size === "lg" ? "text-display-lg" : "text-display-md"} font-semibold ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.08}>
          <div
            className={`mt-6 max-w-xl text-[1.0625rem] leading-relaxed ${
              light ? "text-white/72" : "text-charcoal/80"
            }`}
          >
            {intro}
          </div>
        </Reveal>
      )}
    </div>
  );
}
