import Image from "next/image";
import { DOCTOR, IMAGES } from "@/lib/constants";

type LogoProps = {
  variant?: "standard" | "white";
  className?: string;
  priority?: boolean;
};

/** The supplied brand logo, displayed unaltered at its native aspect ratio. */
export function Logo({ variant = "standard", className = "", priority }: LogoProps) {
  return (
    <Image
      src={variant === "white" ? IMAGES.logoWhite : IMAGES.logo}
      alt={`${DOCTOR.fullName} – ${DOCTOR.designation.replace(" (PEMH)", "")}`}
      width={IMAGES.logoWidth}
      height={IMAGES.logoHeight}
      preload={priority}
      className={`h-auto object-contain ${className}`}
    />
  );
}
