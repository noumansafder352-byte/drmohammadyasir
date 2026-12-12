import { SOCIAL_LINKS } from "@/lib/constants";

type Platform = (typeof SOCIAL_LINKS)[number]["platform"];

/** Simple brand marks drawn on a 24×24 grid, filled with currentColor. */
function BrandIcon({ platform, className }: { platform: Platform; className?: string }) {
  switch (platform) {
    case "facebook":
      return (
        <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M14 8.5h3V4.5h-3c-2.9 0-4.6 1.9-4.6 4.7v2.3H7v4h2.4V24h4.1v-8.5h3l.5-4h-3.5V9.6c0-.7.4-1.1 1-1.1Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5.2" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
        </svg>
      );
  }
}

/** Row of social icons. Profiles without a URL render as plain (non-link) icons. */
export function SocialIcons({
  className = "",
  variant = "compact",
}: {
  className?: string;
  /** compact: small icons for the header top bar. large: framed circles for the footer. */
  variant?: "compact" | "large";
}) {
  const large = variant === "large";
  const base = large
    ? "flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] transition-[color,background-color,border-color,translate] duration-500 ease-out-soft hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-white hover:bg-white hover:text-navy"
    : "flex size-7 items-center justify-center rounded-full text-white/75 transition-[color,background-color] duration-300 hover:bg-white hover:text-navy";
  const icon = large ? "size-[1.05rem]" : "size-[0.85rem]";
  return (
    <ul aria-label="Social media" className={`flex items-center ${large ? "gap-3" : "gap-1"} ${className}`}>
      {SOCIAL_LINKS.map(({ platform, label, url }) => (
        <li key={platform}>
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer external"
              aria-label={`${label} (opens in a new tab)`}
              className={base}
            >
              <BrandIcon platform={platform} className={icon} />
            </a>
          ) : (
            <span role="img" aria-label={`${label} (profile link to be added)`} title={label} className={base}>
              <BrandIcon platform={platform} className={icon} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
