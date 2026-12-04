import InteractiveCanvas from "@/components/InteractiveCanvas";
import MagneticCursor from "@/components/MagneticCursor";
import CommandPalette from "@/components/CommandPalette";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeRibbon from "@/components/MarqueeRibbon";
import About from "@/components/About";
import Projects from "@/components/Projects";
import ArchitectureExplorer from "@/components/ArchitectureExplorer";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import DevOpsShowcase from "@/components/DevOpsShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <InteractiveCanvas />
      <MagneticCursor />
      <CommandPalette />
      <Navbar />
      <Hero />
      <MarqueeRibbon variant="crossed" className="-mt-8 -mb-4" />
      <About />
      <Projects />
      <ArchitectureExplorer />
      <Skills />
      <MarqueeRibbon
        variant="single"
        items={[
          "DOCKER",
          "KUBERNETES",
          "GITHUB ACTIONS",
          "AWS CLOUD",
          "POSTGRESQL",
          "SUPABASE RLS",
          "FIREBASE",
          "SQLITE",
        ]}
        className="relative z-35 -mt-6 mb-4"
      />
      <Experience />
      <DevOpsShowcase />
      <Footer />
    </main>
  );
}
