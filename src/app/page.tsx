"use client";

import dynamic from "next/dynamic";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { SpaceTerminal } from "@/components/ui/SpaceTerminal";
import { ScrollController } from "@/components/animations/ScrollController";
import { AudioManager } from "@/components/audio/AudioManager";
import { AudioControls } from "@/components/audio/AudioControls";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { useExperienceStore } from "@/stores/experienceStore";

const ExperienceCanvas = dynamic(
  () =>
    import("@/components/canvas/ExperienceCanvas").then(
      (mod) => mod.ExperienceCanvas
    ),
  { ssr: false }
);

export default function HomePage() {
  const resumeMode = useExperienceStore((s) => s.resumeMode);

  return (
    <>
      {!resumeMode && <ExperienceCanvas />}
      <Preloader />
      <CustomCursor />
      <ScrollController />
      <AudioManager />
      <Navbar />
      <SpaceTerminal />
      <AudioControls />

      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-[#E8EDF5]/10 py-8 px-6 text-center font-mono text-xs text-[#9199AC]">
        © 2026 Jade Teja — Engineering Beyond Limits.
      </footer>
    </>
  );
}
