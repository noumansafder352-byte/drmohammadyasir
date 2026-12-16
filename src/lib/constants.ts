/**
 * Single source of truth for verified practice information.
 * Only information supplied by the client belongs here – do not add
 * opening hours, ratings, coordinates or social profiles until confirmed.
 */

/**
 * Production domain. Set NEXT_PUBLIC_SITE_URL at build time
 * (e.g. NEXT_PUBLIC_SITE_URL=https://www.your-domain.com npm run build)
 * so canonical URLs, Open Graph URLs and the sitemap point to the real site.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com"
).replace(/\/$/, "");

export const DOCTOR = {
  fullName: "Brigadier (R) Dr. Muhammad Yasir",
  shortName: "Dr. Muhammad Yasir",
  familiarName: "Dr. Yasir",
  rank: "Brigadier (R)",
  qualifications: ["MBBS", "FCPS Medicine", "CHPE"] as const,
  designation: "Classified Medical Specialist (PEMH)",
  distinction: "Former Personal Physician to the President of Pakistan",
} as const;

/**
 * Social profiles shown in the header top bar.
 * Paste each real profile URL here; while a value is null the icon is
 * shown but is not a link (no invented or guessed profile addresses).
 */
export const SOCIAL_LINKS: {
  platform: "facebook" | "instagram" | "youtube" | "tiktok";
  label: string;
  url: string | null;
}[] = [
  {
    platform: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/drmuhammadyasirrwp/",
  },
  {
    platform: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/drmuhammadyasirrwp",
  },
  { platform: "youtube", label: "YouTube", url: null },
  { platform: "tiktok", label: "TikTok", url: null },
];

export const CONTACT = {
  phoneDisplay: "0300 5977883",
  phoneHref: "tel:+923005977883",
  phoneInternational: "+92 300 5977883",
  /** WhatsApp chat on the clinic number, used by every "Book Appointment" button. */
  whatsappHref: "https://wa.me/923005977883",
  addressLines: [
    "LG Floor, Avalon Plaza, Mall Road",
    "Adjacent to Cantonment Board Office",
    "Saddar, Rawalpindi, Pakistan",
  ],
  addressFull:
    "LG Floor, Avalon Plaza, Mall Road, Adjacent to Cantonment Board Office, Saddar, Rawalpindi, Pakistan.",
  addressShort: "Avalon Plaza, Mall Road, Saddar, Rawalpindi",
  street:
    "LG Floor, Avalon Plaza, Mall Road, Adjacent to Cantonment Board Office, Saddar",
  locality: "Rawalpindi",
  country: "PK",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Avalon+Plaza+Mall+Road+Saddar+Rawalpindi+Pakistan",
  // Keyless Google Maps embed. Only requested after the visitor opts in.
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Avalon+Plaza,+Mall+Road,+Saddar,+Rawalpindi,+Pakistan&z=17&hl=en&output=embed",
} as const;

/**
 * Photography. Set a path (e.g. "/images/dr-yasir-portrait.webp") once a
 * genuine, approved photograph is supplied. While null, a designed
 * placeholder is rendered in its place.
 */
export const IMAGES = {
  logo: "/images/Dr_Yasir_Logo.webp",
  logoWhite: "/images/Dr_Yasir_Logo-White.webp",
  logoWidth: 1400,
  logoHeight: 347,
  ogImage: "/images/og-image.jpg",
  /** Supplied studio portrait (grey backdrop). */
  doctorPortrait: "/images/dr-yasir-portrait-studio.webp" as string | null,
  /** Office photograph with the background removed (transparent), used in the hero. */
  doctorCutout: "/images/dr-yasir-cutout.webp",
  /** Supplied consultation photo (introduction panel background). */
  consultation: "/images/consultation.webp",
  doctorCutoutWidth: 1086,
  doctorCutoutHeight: 1448,
} as const;

export const SEO = {
  title: "Medical Specialist in Rawalpindi | Dr. Muhammad Yasir",
  description:
    "Consult Brigadier (R) Dr. Muhammad Yasir, FCPS Medicine, a Classified Medical Specialist in Saddar, Rawalpindi. Call 0300 5977883.",
} as const;

export const SERVICES = [
  {
    title: "Diabetes & Hypertension",
    description:
      "Medical assessment and management of diabetes, high blood pressure, and related health concerns.",
    icon: "heart-pulse",
    image: "/images/services/chronic-care.webp",
  },
  {
    title: "Fever & Respiratory Conditions",
    description:
      "Clinical evaluation of fever, cough, chest-related complaints, and respiratory symptoms.",
    icon: "thermometer",
    image: "/images/services/fever-respiratory.webp",
  },
  {
    title: "Joint & Musculoskeletal Disorders",
    description:
      "Medical assessment of joint pain and related musculoskeletal health concerns.",
    icon: "bone",
    image: "/images/services/diagnosis.webp",
  },
  {
    title: "Blood Disorders",
    description:
      "Clinical assessment and medical guidance for various blood-related disorders.",
    icon: "droplet",
    image: "/images/services/blood-disorders.webp",
  },
  {
    title: "Kidney & Gastrointestinal Diseases",
    description:
      "Medical consultation for kidney conditions, stomach disorders, and digestive health concerns.",
    icon: "stethoscope",
    image: "/images/services/kidney-gastro.webp",
  },
  {
    title: "Liver, Immune & Complex Medical Conditions",
    description:
      "Medical evaluation and management guidance for liver diseases, immune system disorders, and complex medical conditions.",
    icon: "microscope",
    image: "/images/services/liver-immune.webp",
  },
] as const;

/**
 * Medical conditions listed in the doctor's profile (homepage "Medical Expertise" section).
 * Copy supplied by the client.
 */
export const CONDITIONS = [
  {
    title: "Complex & Multi System Disorders",
    description: "Assessment of complex and multiple medical conditions.",
    icon: "microscope",
  },
  {
    title: "Thyroid & Other Endocrinological Conditions",
    description: "Evaluation and management of thyroid and hormone-related conditions.",
    icon: "activity",
  },
  {
    title: "Joint Pain & Disorders",
    description: "Evaluation of joint pain and related disorders.",
    icon: "bone",
  },
  {
    title: "Chest Diseases",
    description: "Assessment of chest and respiratory conditions.",
    icon: "stethoscope",
  },
  {
    title: "Gastrointestinal & Stomach Diseases",
    description: "Assessment of digestive and stomach disorders.",
    icon: "pill",
  },
  {
    title: "Cough & Respiratory Conditions",
    description: "Assessment of cough and breathing-related concerns.",
    icon: "wind",
  },
  {
    title: "Immune System Disorders",
    description: "Evaluation of immune-related health conditions.",
    icon: "shield-plus",
  },
  {
    title: "Fever",
    description: "Evaluation and assessment of fever-related conditions.",
    icon: "thermometer",
  },
  {
    title: "Liver Diseases",
    description: "Evaluation and management of liver conditions.",
    icon: "flask",
  },
  {
    title: "Diabetes (Sugar)",
    description: "Blood sugar assessment and diabetes management.",
    icon: "syringe",
  },
  {
    title: "High Blood Pressure",
    description: "Blood pressure assessment and hypertension management.",
    icon: "heart-pulse",
  },
  {
    title: "Blood Disorders",
    description: "Assessment and management of blood-related conditions.",
    icon: "droplet",
  },
  {
    title: "Kidney Diseases",
    description: "Medical evaluation of kidney-related conditions.",
    icon: "bean",
  },
  {
    title: "Geriatric Medical Issues",
    description: "Medical assessment and care for health concerns in older adults.",
    icon: "hand-heart",
  },
] as const;

export const REASONS = [
  {
    title: "Distinguished Medical Experience",
    description:
      "Benefit from the experience of a medical professional with a distinguished background in military and clinical healthcare.",
  },
  {
    title: "Qualified Medical Expertise",
    description:
      "MBBS, FCPS Medicine, and CHPE qualifications backed by professional medical training.",
  },
  {
    title: "Personalised Medical Attention",
    description:
      "Every patient receives attentive consultation and healthcare guidance based on their individual medical needs.",
  },
  {
    title: "Professional & Ethical Care",
    description:
      "A commitment to responsible medical practice, patient dignity, and informed healthcare decisions.",
  },
] as const;

/**
 * PLACEHOLDER COPY – supplied sample testimonials. Replace with authentic,
 * consented patient feedback before launch. Never add names, photos,
 * star ratings or "verified" badges unless they are genuine.
 */
// PLACEHOLDER names and quotes: replace with real patient feedback (with consent) before launch.
export const TESTIMONIALS = [
  {
    quote:
      "Dr. Yasir is very professional and attentive. He takes the time to understand health concerns and provides clear medical guidance.",
    name: "Ahmed Raza",
    attribution: "Patient Feedback",
  },
  {
    quote:
      "A very professional consultation experience. The doctor listens carefully, explains medical concerns clearly, and provides thoughtful advice.",
    name: "Ayesha Siddiqui",
    attribution: "Patient Feedback",
  },
  {
    quote:
      "An experienced and knowledgeable medical specialist. I appreciated the attention, guidance, and professionalism throughout my consultation.",
    name: "Usman Khalid",
    attribution: "Patient Feedback",
  },
] as const;

export const FAQS = [
  {
    question: "Who is Brigadier (R) Dr. Muhammad Yasir?",
    answer:
      "Brigadier (R) Dr. Muhammad Yasir is a qualified Medical Specialist holding MBBS, FCPS Medicine, and CHPE qualifications. He has served as a Classified Medical Specialist at PEMH and as the former Personal Physician to the President of Pakistan.",
  },
  {
    question: "Where is Dr. Muhammad Yasir's clinic located?",
    answer:
      "The clinic is located at LG Floor, Avalon Plaza, Mall Road, adjacent to the Cantonment Board Office, Saddar, Rawalpindi.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can contact the clinic directly at 0300 5977883 to enquire about appointment availability and schedule your consultation.",
  },
  {
    question: "What medical services are available?",
    answer:
      "Medical consultation and services may include general medical assessment, internal medicine consultation, chronic disease management, preventive healthcare, and follow-up consultations. Please contact the clinic to confirm the services available.",
  },
  {
    question: "What qualifications does Dr. Muhammad Yasir hold?",
    answer:
      "Dr. Yasir holds MBBS, FCPS Medicine, and CHPE qualifications. He is also a Classified Medical Specialist (PEMH).",
  },
  {
    question: "Should I bring previous medical reports to my consultation?",
    answer:
      "Yes. If available, bring your previous medical reports, investigation results, prescriptions, and details of any ongoing medications. These can help support a more informed medical assessment.",
  },
  {
    question: "Can I contact the clinic before visiting?",
    answer:
      "Yes. You can call 0300 5977883 to enquire about consultation timings, appointment availability, and other clinic-related information.",
  },
] as const;
