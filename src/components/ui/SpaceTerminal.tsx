"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useExperienceStore } from "@/stores/experienceStore";
import { PROFILE } from "@/data/profile";
import { EXPERIENCES } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { SKILL_ORBITS } from "@/data/skills";

export function SpaceTerminal() {
  const { terminalOpen, setTerminalOpen, toggleReducedGravity, reducedGravity } =
    useExperienceStore();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "TEJA UNIVERSE TERMINAL v1.0 — Type 'help' for commands.",
  ]);

  if (!terminalOpen) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }
    if (cmd === "exit") {
      setTerminalOpen(false);
      return;
    }

    let output = `Unknown command: '${cmd}'. Type 'help'.`;

    if (cmd === "help") {
      output =
        "Commands: help, about, skills, experience, projects, resume, contact, gravity, clear, exit";
    } else if (cmd === "about") {
      output = `${PROFILE.name} — ${PROFILE.roles.join(" / ")} (${PROFILE.location}).`;
    } else if (cmd === "skills") {
      output = SKILL_ORBITS.map(
        (o) => `${o.title}: ${o.skills.map((s) => s.name).join(", ")}`
      ).join(" | ");
    } else if (cmd === "experience") {
      output = EXPERIENCES.map(
        (e) => `${e.role} @ ${e.company} (${e.duration})`
      ).join(" | ");
    } else if (cmd === "projects") {
      output = PROJECTS.map((p) => `${p.title} (${p.category})`).join(" | ");
    } else if (cmd === "resume") {
      output = `Resume available at ${PROFILE.resumePath}`;
    } else if (cmd === "contact") {
      output = `Email: ${PROFILE.email} | GitHub: ${PROFILE.github}`;
    } else if (cmd === "gravity") {
      toggleReducedGravity();
      output = `Reduced gravity mode: ${!reducedGravity ? "ENABLED" : "DISABLED"}`;
    }

    setHistory((prev) => [...prev, `> ${raw}`, output]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Space Terminal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
    >
      <div className="hud-panel-glow max-w-2xl w-full rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E8EDF5]/10 bg-[#101018]">
          <span className="font-mono text-xs text-[#82D9FF]">
            JADE_TEJA://UNIVERSE_TERMINAL
          </span>
          <button
            type="button"
            onClick={() => setTerminalOpen(false)}
            aria-label="Close terminal"
            className="text-[#9199AC] hover:text-[#FFFFFF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 h-64 overflow-y-auto font-mono text-xs space-y-2 text-[#E8EDF5]/90">
          {history.map((line, idx) => (
            <p key={idx} className={line.startsWith(">") ? "text-[#82D9FF]" : ""}>
              {line}
            </p>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center border-t border-[#E8EDF5]/10 px-4 py-2.5 bg-[#030305]"
        >
          <span className="font-mono text-xs text-[#82D9FF] mr-2">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g. help, about, skills)..."
            aria-label="Terminal command input"
            className="flex-1 bg-transparent font-mono text-xs text-[#E8EDF5] focus:outline-none"
            autoFocus
          />
        </form>
      </div>
    </div>
  );
}
