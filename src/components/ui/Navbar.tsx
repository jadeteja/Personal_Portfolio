"use client";

import { useState } from "react";
import { Menu, X, Download, Terminal, FileText } from "lucide-react";
import { useExperienceStore } from "@/stores/experienceStore";
import { useQualityStore } from "@/stores/qualityStore";
import { PROFILE } from "@/data/profile";
import { QualityLevel, SectionId } from "@/types";

const NAV_ITEMS: { id: SectionId; label: string; chapter: string }[] = [
  { id: "hero", label: "Home", chapter: "00" },
  { id: "about", label: "About", chapter: "01" },
  { id: "skills", label: "Skills", chapter: "02" },
  { id: "experience", label: "Experience", chapter: "03" },
  { id: "projects", label: "Projects", chapter: "04" },
  { id: "education", label: "Education", chapter: "05" },
  { id: "contact", label: "Contact", chapter: "06" },
];

export function Navbar() {
  const { activeSection, scrollProgress, resumeMode, setResumeMode, setTerminalOpen } =
    useExperienceStore();
  const { quality, setQuality } = useQualityStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: SectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrollProgress > 0.02
          ? "bg-[#030305]/80 backdrop-blur-md border-b border-[#E8EDF5]/10"
          : "bg-transparent"
      }`}
    >
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-[#82D9FF] transition-[width] duration-100"
        style={{ width: `${Math.round(scrollProgress * 100)}%` }}
      />

      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between"
      >
        {/* JT Monogram */}
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          aria-label="Jade Teja Home"
          className="font-hud text-lg font-bold tracking-[0.25em] text-[#FFFFFF] hover:text-[#82D9FF] transition-colors cursor-pointer"
        >
          JT
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`font-mono text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                    active
                      ? "text-[#82D9FF]"
                      : "text-[#9199AC] hover:text-[#E8EDF5]"
                  }`}
                >
                  <span className="text-[10px] opacity-60 mr-1">{item.chapter}</span>
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right controls */}
        <div className="hidden lg:flex items-center gap-3">
          <select
            aria-label="Visual quality"
            value={quality}
            onChange={(e) => setQuality(e.target.value as QualityLevel)}
            className="bg-[#101018] border border-[#E8EDF5]/15 rounded px-2 py-1 font-mono text-[11px] text-[#9199AC] focus:border-[#82D9FF]"
          >
            <option value="auto">AUTO</option>
            <option value="high">HIGH</option>
            <option value="low">LOW</option>
            <option value="fallback">STATIC</option>
          </select>

          <button
            type="button"
            onClick={() => setResumeMode(!resumeMode)}
            className={`px-3 py-1.5 rounded-full border font-mono text-[11px] tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer ${
              resumeMode
                ? "border-[#82D9FF] text-[#82D9FF] bg-[#82D9FF]/10"
                : "border-[#E8EDF5]/20 text-[#9199AC] hover:text-[#E8EDF5]"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            {resumeMode ? "3D MODE" : "QUICK VIEW"}
          </button>

          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            aria-label="Open Space Terminal"
            title="Space Terminal"
            className="p-2 rounded-full border border-[#E8EDF5]/15 text-[#9199AC] hover:text-[#82D9FF] hover:border-[#82D9FF]/50 transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
          </button>

          <a
            href={PROFILE.resumePath}
            download="Jade-Teja-Resume.pdf"
            className="px-3.5 py-1.5 rounded-full bg-[#E8EDF5] text-[#030305] font-mono text-[11px] font-medium tracking-wider flex items-center gap-1.5 hover:bg-[#82D9FF] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            RESUME
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden p-2 text-[#E8EDF5] hover:text-[#82D9FF] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile full-screen drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-[#030305]/95 backdrop-blur-xl px-6 py-8 flex flex-col justify-between">
          <ul className="space-y-5">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="w-full text-left font-display text-2xl text-[#E8EDF5] hover:text-[#82D9FF] flex items-baseline gap-3"
                >
                  <span className="font-mono text-xs text-[#82D9FF]">
                    {item.chapter}
                  </span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-6 border-t border-[#E8EDF5]/10">
            <a
              href={PROFILE.resumePath}
              download="Jade-Teja-Resume.pdf"
              className="w-full py-3 rounded-full bg-[#E8EDF5] text-[#030305] font-mono text-xs font-semibold tracking-widest text-center"
            >
              DOWNLOAD RESUME
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
