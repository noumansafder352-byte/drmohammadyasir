import { CONTACT, DOCTOR, IMAGES, SEO, SITE_URL } from "@/lib/constants";

/**
 * Schema.org JSON-LD built only from verified, client-supplied facts.
 * Deliberately omitted until confirmed: opening hours, geo coordinates,
 * ratings/reviews, price range, social profiles, medical specialty codes.
 */
export function StructuredData() {
  const practiceId = `${SITE_URL}/#practice`;
  const personId = `${SITE_URL}/#physician`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": practiceId,
        name: DOCTOR.fullName,
        description: SEO.description,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}${IMAGES.logo}`,
        image: `${SITE_URL}${IMAGES.ogImage}`,
        telephone: CONTACT.phoneInternational,
        address: {
          "@type": "PostalAddress",
          streetAddress: CONTACT.street,
          addressLocality: CONTACT.locality,
          addressCountry: CONTACT.country,
        },
        hasMap: CONTACT.directionsUrl,
        areaServed: { "@type": "City", name: "Rawalpindi" },
        employee: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Muhammad Yasir",
        honorificPrefix: "Brigadier (R) Dr.",
        honorificSuffix: DOCTOR.qualifications.join(", "),
        jobTitle: DOCTOR.designation,
        description: `${DOCTOR.designation}. ${DOCTOR.distinction}.`,
        worksFor: { "@id": practiceId },
        hasCredential: DOCTOR.qualifications.map((q) => ({
          "@type": "EducationalOccupationalCredential",
          name: q,
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: DOCTOR.fullName,
        inLanguage: "en-PK",
        publisher: { "@id": practiceId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Static, developer-controlled data only. "<" is escaped so the JSON
      // can never terminate the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
