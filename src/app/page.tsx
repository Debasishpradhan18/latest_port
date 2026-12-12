import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { DarkContrastSection } from "@/components/DarkContrastSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HorizontalProjects } from "@/components/HorizontalProjects";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SkillsScene } from "@/components/SkillsScene";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TechnologyMarquee } from "@/components/TechnologyMarquee";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#FAF6EF] text-[#1C1009]">
        <div className="grain-overlay" aria-hidden="true" />
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <TechnologyMarquee />
          <About />
          <SkillsScene />
          <HorizontalProjects />
          <DarkContrastSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
