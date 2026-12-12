import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline-light" | "outline-dark" | "text-dark" | "text-light";
type Size = "md" | "lg";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Leading icon (e.g. a phone). Replaces the trailing arrow. */
  icon?: ReactNode;
  /** Hide the trailing arrow. */
  plain?: boolean;
  className?: string;
  ariaLabel?: string;
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 font-display font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,translate,scale,box-shadow] duration-500 ease-out-soft active:scale-[0.98] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 select-none";

const sizes: Record<Size, string> = {
  md: "min-h-12 py-2.5 px-6 text-[0.95rem] leading-tight text-center rounded-full",
  lg: "min-h-14 py-3 px-7 text-base leading-tight text-center rounded-full",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-teal text-white hover:bg-deep-teal shadow-[0_10px_30px_-12px_rgb(30_135_155/0.7)] hover:shadow-[0_14px_34px_-12px_rgb(22_103_131/0.8)]",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy",
  "outline-dark": "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  "text-dark": "!min-h-0 !p-0 !rounded-none text-navy hover:text-teal",
  "text-light": "!min-h-0 !p-0 !rounded-none text-white hover:text-cyan",
};

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  plain,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const external = isExternal(href);
  const isProtocol = /^(tel|mailto):/.test(href);
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const Arrow = external ? ArrowUpRight : ArrowRight;

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {!plain && !icon && (
        <span
          aria-hidden
          className="relative inline-flex size-5 items-center justify-center overflow-hidden"
        >
          <Arrow className="size-[1.05rem] transition-transform duration-500 ease-out-soft group-hover/btn:translate-x-5" />
          <Arrow className="absolute size-[1.05rem] -translate-x-5 transition-transform duration-500 ease-out-soft group-hover/btn:translate-x-0" />
        </span>
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </>
  );

  if (external || isProtocol) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer external" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
