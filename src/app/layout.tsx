import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { StructuredData } from "@/components/seo/StructuredData";
import { DOCTOR, IMAGES, SEO, SITE_URL } from "@/lib/constants";
import "./globals.css";

// Self-hosted at build time by next/font – no runtime requests to Google.
// Editorial serif for headings and large statements.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Refined sans for body copy and interface text (nav, buttons, labels).
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO.title,
    template: `%s | ${DOCTOR.shortName}`,
  },
  description: SEO.description,
  applicationName: DOCTOR.fullName,
  authors: [{ name: DOCTOR.fullName }],
  keywords: [
    "Medical Specialist Rawalpindi",
    "FCPS Medicine Rawalpindi",
    "Internal Medicine Consultation",
    "Diabetes Specialist Rawalpindi",
    "Hypertension Doctor Rawalpindi",
    "Dr. Muhammad Yasir",
    "Saddar Rawalpindi doctor",
    "Classified Medical Specialist",
  ],
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, address: false, email: false },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "/",
    siteName: DOCTOR.fullName,
    title: SEO.title,
    description: SEO.description,
    images: [{ url: IMAGES.ogImage, width: 1200, height: 630, alt: `${DOCTOR.fullName} logo` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
    images: [IMAGES.ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a2a47",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <StructuredData />
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ScrollToTop />
          <CustomCursor />
        </MotionConfig>
      </body>
    </html>
  );
}
