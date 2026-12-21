import { PortfolioEngine } from "@/components/PortfolioEngine";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { WorkSection } from "@/components/WorkSection";
import { EditedForSection } from "@/components/EditedForSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesTestimonialsSection } from "@/components/ServicesTestimonialsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <PortfolioEngine>
      <HeroSection />
      <StatsSection />
      <WorkSection />
      <EditedForSection />
      <AboutSection />
      <ServicesTestimonialsSection />
      <ContactSection />
    </PortfolioEngine>
  );
}
