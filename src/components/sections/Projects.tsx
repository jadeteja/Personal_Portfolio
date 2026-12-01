import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative py-28 sm:py-36 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <div className="space-y-4 mb-14">
        <p className="font-mono text-xs tracking-[0.25em] text-[#82D9FF]">
          04 / SELECTED MISSIONS
        </p>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-tight text-[#FFFFFF]">
          IDEAS INTO REALITY.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            data-cursor="explore"
            className="hud-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#82D9FF]/45 transition-all group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#82D9FF]">
                  {project.code}
                </span>
                <span className="font-mono text-[11px] text-[#9199AC]">
                  {project.category}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#FFFFFF] group-hover:text-[#82D9FF] transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-[#E8EDF5]/80 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-[#030305]/80 border border-[#E8EDF5]/10 font-mono text-[11px] text-[#9199AC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E8EDF5]/10">
              <Link
                href={`/projects/${project.slug}`}
                className="px-4 py-2 rounded-full bg-[#E8EDF5] text-[#030305] font-hud text-[11px] font-semibold tracking-wider hover:bg-[#82D9FF] transition-colors"
              >
                VIEW CASE STUDY
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full border border-[#E8EDF5]/20 text-[#E8EDF5] font-hud text-[11px] tracking-wider hover:border-[#82D9FF] hover:text-[#82D9FF] transition-colors inline-flex items-center gap-1"
                >
                  VIEW LIVE PROJECT
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
