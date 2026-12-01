"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "interactive" | "explore" | "drag" | "external";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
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
    setEnabled(!isTouch);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor-active");
    const dot = dotRef.current;
    const ring = ringRef.current;
    const ripple = rippleRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorAttr = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (cursorAttr === "explore") {
        setMode("explore");
        return;
      }
      if (cursorAttr === "drag") {
        setMode("drag");
        return;
      }

      const externalLink = target.closest('a[target="_blank"]');
      if (externalLink) {
        setMode("external");
        return;
      }

      const interactive = target.closest("a, button, [role='button'], select");
      if (interactive) {
        setMode("interactive");
        return;
      }

      setMode("default");
    };

    const onDown = (e: MouseEvent) => {
      if (!ripple) return;
      gsap.killTweensOf(ripple);
      gsap.set(ripple, {
        x: e.clientX,
        y: e.clientY,
        scale: 0.4,
        opacity: 0.85,
      });
      gsap.to(ripple, {
        scale: 2.6,
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringClasses =
    mode === "explore" || mode === "drag"
      ? "w-16 h-16 bg-[#82D9FF]/12 border-[#82D9FF]"
      : mode === "interactive" || mode === "external"
      ? "w-12 h-12 bg-[#82D9FF]/10 border-[#82D9FF]/80"
      : "w-8 h-8 border-[#82D9FF]/50";

  return (
    <>
      {/* Center luminous dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[90] w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFFFFF] pointer-events-none shadow-[0_0_8px_#82D9FF]"
      />

      {/* Tracking ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2 rounded-full border pointer-events-none flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ${ringClasses}`}
      >
        {mode === "explore" && (
          <span className="font-mono text-[9px] tracking-widest text-[#82D9FF]">
            EXPLORE
          </span>
        )}
        {mode === "drag" && (
          <span className="font-mono text-[9px] tracking-widest text-[#82D9FF]">
            DRAG
          </span>
        )}
        {mode === "external" && (
          <span className="font-mono text-xs text-[#82D9FF]">↗</span>
        )}
      </div>

      {/* Click energy ripple */}
      <div
        ref={rippleRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[88] w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#82D9FF] pointer-events-none opacity-0"
      />
    </>
  );
}
