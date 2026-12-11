import { AboutEducationBand } from "@/components/AboutEducationBand";
import { ExperienceContactBand } from "@/components/ExperienceContactBand";
import { Footer } from "@/components/Footer";
import { HeroBand } from "@/components/HeroBand";
import { Navbar } from "@/components/Navbar";
import { ProjectsBand } from "@/components/ProjectsBand";
import { ResearchBand } from "@/components/ResearchBand";
import { SpotlightSkillsBand } from "@/components/SpotlightSkillsBand";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--ps-canvas-dark)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--ps-primary)] focus:px-5 focus:py-2.5 focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroBand />
        <AboutEducationBand />
        <ProjectsBand />
        <ResearchBand />
        <SpotlightSkillsBand />
        <ExperienceContactBand />
      </main>

      <Footer />
    </div>
  );
}
