import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-[#030305] text-[#E8EDF5] px-6 sm:px-12 lg:px-20 py-16 max-w-5xl mx-auto space-y-12">
      <div className="flex items-center justify-between">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#9199AC] hover:text-[#82D9FF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          BACK TO UNIVERSE
        </Link>
        <span className="font-mono text-xs text-[#82D9FF]">{project.code}</span>
      </div>

      <header className="space-y-4 border-b border-[#E8EDF5]/10 pb-8">
        <p className="font-mono text-xs tracking-[0.2em] text-[#8175FA] uppercase">
          {project.category}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#FFFFFF]">
          {project.title}
        </h1>
        <p className="text-lg text-[#E8EDF5]/85 leading-relaxed">
          {project.description}
        </p>

        {project.liveUrl && (
          <div className="pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E8EDF5] text-[#030305] font-hud text-xs font-semibold tracking-wider hover:bg-[#82D9FF] transition-colors"
            >
              VIEW LIVE PROJECT
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      <section className="space-y-3">
        <h2 className="font-hud text-sm tracking-[0.18em] text-[#82D9FF]">
          PROJECT CONTEXT
        </h2>
        <p className="text-base text-[#E8EDF5]/80 leading-relaxed">
          {project.context}
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <section className="hud-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-hud text-sm tracking-[0.18em] text-[#82D9FF]">
            DEVELOPER CONTRIBUTIONS
          </h2>
          <ul className="space-y-2 text-sm text-[#E8EDF5]/85 list-disc pl-5">
            {project.contributions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="hud-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-hud text-sm tracking-[0.18em] text-[#82D9FF]">
            IMPLEMENTED FUNCTIONALITY
          </h2>
          <ul className="space-y-2 text-sm text-[#E8EDF5]/85 list-disc pl-5">
            {project.features.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="space-y-3">
        <h2 className="font-hud text-sm tracking-[0.18em] text-[#82D9FF]">
          TECHNOLOGY STACK
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-1.5 rounded-full hud-panel font-mono text-xs text-[#E8EDF5]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      <nav
        aria-label="Project navigation"
        className="flex items-center justify-between pt-8 border-t border-[#E8EDF5]/10"
      >
        <Link
          href={`/projects/${prev.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#9199AC] hover:text-[#82D9FF]"
        >
          <ArrowLeft className="w-4 h-4" />
          {prev.title}
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#9199AC] hover:text-[#82D9FF]"
        >
          {next.title}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </nav>
    </main>
  );
}
