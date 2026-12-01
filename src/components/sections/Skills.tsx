"use client";

import { useState } from "react";
import { SKILL_ORBITS } from "@/data/skills";
import { SkillItem } from "@/types";

export function Skills() {
  const [activeOrbitId, setActiveOrbitId] = useState(SKILL_ORBITS[0].id);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    SKILL_ORBITS[0].skills[0]
  );

  const activeOrbit =
    SKILL_ORBITS.find((o) => o.id === activeOrbitId) ?? SKILL_ORBITS[0];

  return (
    <section
      id="skills"
      className="relative py-28 sm:py-36 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <div className="space-y-4 mb-12">
        <p className="font-mono text-xs tracking-[0.25em] text-[#82D9FF]">
          02 / TECHNICAL CONSTELLATION
        </p>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-tight text-[#FFFFFF]">
          MY TECHNOLOGICAL UNIVERSE.
        </h2>
      </div>

      {/* Interactive Orbit Selector + Inspector */}
      <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
        <div className="lg:col-span-5 space-y-2">
          {SKILL_ORBITS.map((orbit) => {
            const isActive = orbit.id === activeOrbit.id;
            return (
              <button
                key={orbit.id}
                type="button"
                onClick={() => {
                  setActiveOrbitId(orbit.id);
                  setSelectedSkill(orbit.skills[0]);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isActive
                    ? "hud-panel-glow border-[#82D9FF]/50 text-[#FFFFFF]"
                    : "hud-panel border-[#E8EDF5]/10 text-[#9199AC] hover:text-[#E8EDF5]"
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-[#82D9FF] block">
                    {orbit.orbitNumber}
                  </span>
                  <span className="font-display text-sm sm:text-base font-medium">
                    {orbit.title}
                  </span>
                </div>
                <span className="font-mono text-xs opacity-70">
                  {orbit.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 hud-panel-glow rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#E8EDF5]/10 pb-4">
            <div>
              <span className="font-mono text-xs text-[#82D9FF]">
                {activeOrbit.orbitNumber}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                {activeOrbit.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {activeOrbit.skills.map((skill) => {
              const selected = selectedSkill.name === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer ${
                    selected
                      ? "bg-[#82D9FF] text-[#030305] font-semibold"
                      : "bg-[#030305]/70 border border-[#E8EDF5]/15 text-[#E8EDF5] hover:border-[#82D9FF]/60"
                  }`}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#E8EDF5]/10 space-y-1.5">
            <p className="font-mono text-xs text-[#8175FA] uppercase tracking-wider">
              {selectedSkill.category}
            </p>
            <p className="font-display text-lg font-medium text-[#FFFFFF]">
              {selectedSkill.name}
            </p>
            <p className="text-sm text-[#9199AC] leading-relaxed">
              {selectedSkill.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
