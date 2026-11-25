import { AboutSection } from "@/components/home/about-section";
import { ContactSection } from "@/components/home/contact-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { FeaturedWork } from "@/components/home/featured-work";
import { FreelanceSection } from "@/components/home/freelance-section";
import { Hero } from "@/components/home/hero";
import { ProofStrip } from "@/components/home/proof-strip";
import { SkillsSection } from "@/components/home/skills-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <FeaturedWork />
      <AboutSection />
      <ExperienceSection />
      <FreelanceSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
