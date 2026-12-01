import { EXPERIENCES } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 sm:py-36 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <div className="space-y-4 mb-14">
        <p className="font-mono text-xs tracking-[0.25em] text-[#82D9FF]">
          03 / MISSION HISTORY
        </p>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-tight text-[#FFFFFF]">
          EXPERIENCE THAT SHAPES ME.
        </h2>
      </div>

      <div className="relative space-y-10 before:content-[''] before:absolute before:left-3 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-[#E8EDF5]/15">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="relative pl-10 sm:pl-16"
          >
            <span
              aria-hidden="true"
              className={`absolute left-1.5 sm:left-4.5 top-2 w-3 h-3 rounded-full border-2 ${
                exp.status === "ACTIVE"
                  ? "bg-[#82D9FF] border-[#82D9FF] shadow-[0_0_12px_#82D9FF]"
                  : "bg-[#030305] border-[#9199AC]"
              }`}
            />

            <div className="hud-panel rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#82D9FF]">
                      {exp.missionNumber}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full border ${
                        exp.status === "ACTIVE"
                          ? "border-[#82D9FF]/40 text-[#82D9FF]"
                          : "border-[#9199AC]/30 text-[#9199AC]"
                      }`}
                    >
                      {exp.status}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                    {exp.role}
                  </h3>
                  <p className="text-base text-[#E8EDF5]/90">
                    {exp.company} — <span className="text-[#9199AC]">{exp.location}</span>
                  </p>
                </div>

                <span className="font-mono text-xs text-[#9199AC]">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-[#E8EDF5]/80 list-disc pl-5">
                {exp.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#030305]/80 border border-[#E8EDF5]/10 font-mono text-xs text-[#9199AC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
