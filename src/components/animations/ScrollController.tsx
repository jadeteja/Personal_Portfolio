"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperienceStore } from "@/stores/experienceStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionId } from "@/types";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS: SectionId[] = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "contact",
];

export function ScrollController() {
  const setScrollProgress = useExperienceStore((s) => s.setScrollProgress);
  const setActiveSection = useExperienceStore((s) => s.setActiveSection);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(SECTION_IDS[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [reducedMotion, setActiveSection, setScrollProgress]);

  return null;
}
