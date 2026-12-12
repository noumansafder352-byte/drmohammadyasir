# Brigadier (R) Dr. Muhammad Yasir — Website

Static marketing site built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion and Lucide icons.
Phase 1 ships the **Home page** only.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build the static site

```bash
# Set the real domain so canonical URLs, Open Graph, sitemap.xml and robots.txt are correct
NEXT_PUBLIC_SITE_URL=https://www.your-domain.com npm run build
```

On Windows PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://www.your-domain.com"; npm run build
```

The deployable site is written to **`out/`**. Upload the *contents* of `out/` (including the hidden `.htaccess`) to
`public_html/` on Namecheap / cPanel hosting. To preview the export locally: `npx serve out`.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/lib/constants.ts` | All verified practice content: doctor details, phone, address, services, FAQs, testimonials, image paths |
| `src/lib/navigation.ts` | Navigation map. Change `PAGES` to `/about/`, `/services/`, `/contact/` when those pages are built |
| `src/components/sections/` | One component per homepage section |
| `src/components/layout/` | Header, mobile menu, footer |
| `src/components/ui/` | Reusable primitives (Button, Reveal/ClipReveal, MagneticButton, Tilt, CustomCursor, FAQAccordion, TestimonialSlider, PortraitFrame, LineMotif, Logo) |
| `src/components/seo/StructuredData.tsx` | Schema.org JSON-LD (verified facts only) |
| `public/.htaccess` | Apache security headers, caching, 404 page |

### Adding the doctor's photograph
Save an approved portrait as `public/images/dr-yasir-portrait.webp` (portrait orientation, about 1200×1500) and set
`IMAGES.doctorPortrait = "/images/dr-yasir-portrait.webp"` in `src/lib/constants.ts`. The hero and profile sections switch
from the placeholder automatically.

### Adding the next pages
Create `src/app/about/page.tsx` (and so on), export page-level `metadata`, update `PAGES` in `navigation.ts`, and add the URLs
to `src/app/sitemap.ts`. The header, footer and design system are shared through `src/app/layout.tsx`.

## Content notes
- **Testimonials are placeholder copy** supplied for layout. Replace them with authentic, consented patient feedback before
  launch. Do not add names, photos, star ratings or "verified" labels unless they are genuine.
- No opening hours, coordinates, ratings or social profiles are published, because none have been confirmed.

## Security
The site is static: no backend, database, forms, cookies, analytics or third-party scripts. Google Maps loads only after the
visitor clicks "Load interactive map".

A static export cannot send HTTP headers itself, so headers are set by the host. `public/.htaccess` (Apache / Namecheap)
already includes:

- `Content-Security-Policy` (scripts, styles, fonts and images limited to self; frames only Google Maps)
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`,
  `Cross-Origin-Opener-Policy`
- Directory listing disabled, dotfiles blocked, sensible cache rules

Still to do at the hosting level:
1. Enable SSL (AutoSSL / Let's Encrypt in cPanel), then uncomment the **HTTPS redirect** and **HSTS** blocks in `.htaccess`.
2. CSP currently allows `'unsafe-inline'` for scripts, which Next.js static export needs for its inline bootstrap scripts.
   Tightening it to hashes is possible but must be regenerated on every build.
3. Run `npm audit` periodically and keep dependencies updated.

These measures reduce risk; they do not make any website immune to vulnerabilities.
