"use client";

import { ArrowDown, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 sm:px-12 lg:px-20 pt-24 pb-16 max-w-7xl mx-auto"
    >
      <div className="max-w-3xl space-y-6">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full hud-panel">
          <span className="w-2 h-2 rounded-full bg-[#82D9FF] animate-pulse" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#82D9FF]">
            {PROFILE.statusLabel}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display font-bold tracking-tight leading-[0.95] text-[clamp(3.25rem,9vw,7.5rem)] text-[#FFFFFF]">
            JADE
            <br />
            TEJA
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
            <span className="font-hud text-sm sm:text-base tracking-[0.16em] text-[#82D9FF]">
              SOFTWARE DEVELOPER
            </span>
            <span className="text-[#9199AC]" aria-hidden="true">
              /
            </span>
            <span className="font-hud text-sm sm:text-base tracking-[0.16em] text-[#E8EDF5]">
              JAVA FULL STACK DEVELOPER
            </span>
          </div>
        </div>

        <p className="font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-[#9199AC]">
          {PROFILE.primaryTagline}
        </p>

        <p className="text-base sm:text-lg text-[#E8EDF5]/85 leading-relaxed max-w-2xl">
          {PROFILE.heroSummary}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-3">
          <button
            type="button"
            onClick={scrollToProjects}
            data-cursor="explore"
            className="px-7 py-3.5 rounded-full bg-[#E8EDF5] text-[#030305] font-hud text-xs font-semibold tracking-[0.18em] hover:bg-[#82D9FF] transition-colors cursor-pointer"
          >
            EXPLORE MY WORK
          </button>

          <a
            href={PROFILE.resumePath}
            download="Jade-Teja-Resume.pdf"
            className="px-7 py-3.5 rounded-full border border-[#E8EDF5]/25 text-[#E8EDF5] font-hud text-xs tracking-[0.18em] hover:border-[#82D9FF] hover:text-[#82D9FF] transition-colors inline-flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            DOWNLOAD RESUME
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-6 sm:left-12 lg:left-20 flex items-center gap-3 text-[#9199AC]">
        <ArrowDown className="w-4 h-4 animate-bounce text-[#82D9FF]" />
        <span className="font-mono text-[11px] tracking-[0.22em] uppercase">
          Scroll to Explore
        </span>
      </div>
    </section>
  );
}
