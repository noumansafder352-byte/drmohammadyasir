import { HeroSection } from "@/components/sections/HeroSection";
import { IntroductionSection } from "@/components/sections/IntroductionSection";
import { DoctorProfileSection } from "@/components/sections/DoctorProfileSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { MedicalExpertiseSection } from "@/components/sections/MedicalExpertiseSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <DoctorProfileSection />
      <ServicesSection />
      <MedicalExpertiseSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FAQSection />
      <LocationSection />
      <FinalCTASection />
    </>
  );
}
