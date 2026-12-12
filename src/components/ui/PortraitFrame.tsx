import Image from "next/image";
import { IMAGES, DOCTOR } from "@/lib/constants";

type PortraitFrameProps = {
  /** Mark the hero instance as high priority so it loads first. */
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Position of the placeholder caption (keeps it clear of overlapping cards / arch curves). */
  captionClassName?: string;
};

/**
 * Doctor portrait slot. Renders the approved photograph from
 * IMAGES.doctorPortrait when one is provided; until then it shows a
 * designed, clearly-labelled placeholder (no stock or generated face).
 */
export function PortraitFrame({
  priority,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  className = "",
  captionClassName = "inset-x-0 top-0 p-6",
}: PortraitFrameProps) {
  const src = IMAGES.doctorPortrait;

  if (src) {
    return (
      <div className={`relative h-full w-full ${className}`}>
        <Image
          src={src}
          alt={`Portrait of ${DOCTOR.fullName}, ${DOCTOR.designation}`}
          fill
          preload={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Portrait of ${DOCTOR.fullName} – photograph to be added`}
      className={`relative h-full w-full overflow-hidden bg-gradient-to-b from-dark-blue to-navy ${className}`}
    >
      <div aria-hidden className="hatch absolute inset-0" />
      {/* Quiet silhouette framing – suggests a portrait without depicting anyone. */}
      <svg aria-hidden viewBox="0 0 400 500" className="absolute inset-x-0 bottom-0 h-[82%] w-full text-white/[0.07]" preserveAspectRatio="xMidYMax meet">
        <circle cx="200" cy="170" r="78" fill="currentColor" />
        <path d="M40 500 C 50 340 120 290 200 290 C 280 290 350 340 360 500 Z" fill="currentColor" />
        <path
          d="M150 300 C 140 360 160 400 200 410 C 240 400 262 372 256 330"
          stroke="rgb(30 189 209 / 0.35)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="256" cy="322" r="10" stroke="rgb(30 189 209 / 0.45)" strokeWidth="2" fill="none" />
      </svg>
      <div className={`absolute ${captionClassName}`}>
        <p className="font-display text-[0.7rem] font-semibold tracking-[0.2em] text-white/40 uppercase">
          Portrait to be supplied
        </p>
      </div>
    </div>
  );
}
