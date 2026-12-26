import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { RestorationSection } from "@/components/sections/RestorationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TechnologySection } from "@/components/sections/TechnologySection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="konten" tabIndex={-1} className="outline-none">
        <div className="page-shell">
          <div className="page-stack">
            <HeroSection />
            <ServicesSection />
            <TechnologySection />
            <RestorationSection />
          </div>
        </div>
      </main>
    </>
  );
}
