"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    if (isTouch) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const cursorAttr = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (cursorAttr === "explore") {
        setLabel("EXPLORE");
      } else if (cursorAttr === "drag") {
        setLabel("DRAG");
      } else {
        setLabel("");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[90] w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFFFFF] pointer-events-none shadow-[0_0_8px_#82D9FF]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#82D9FF]/50 pointer-events-none flex items-center justify-center transition-[width,height] duration-200 ${
          label ? "w-16 h-16 bg-[#82D9FF]/10" : "w-8 h-8"
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] tracking-widest text-[#82D9FF]">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
