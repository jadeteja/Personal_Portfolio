import { Download, ExternalLink } from "lucide-react";
import { EDUCATION } from "@/data/education";

export function Education() {
  return (
    <section
      id="education"
      className="relative py-28 sm:py-36 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <div className="space-y-4 mb-12">
        <p className="font-mono text-xs tracking-[0.25em] text-[#82D9FF]">
          05 / KNOWLEDGE BASE
        </p>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-tight text-[#FFFFFF]">
          THE FOUNDATION.
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 hud-panel rounded-2xl p-7 sm:p-9 space-y-4">
          <span className="font-mono text-xs text-[#82D9FF]">
            ACADEMIC CREDENTIAL
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFFFFF]">
            {EDUCATION.degree}
          </h3>
          <p className="text-lg text-[#E8EDF5]/90">{EDUCATION.field}</p>
          <p className="text-base text-[#9199AC]">{EDUCATION.institution}</p>

          <div className="flex flex-wrap gap-6 pt-4 border-t border-[#E8EDF5]/10 font-mono text-xs">
            <div>
              <span className="text-[#9199AC] block">GRADUATION</span>
              <span className="text-[#E8EDF5] text-sm">
                {EDUCATION.graduationYear}
              </span>
            </div>
            <div>
              <span className="text-[#9199AC] block">CGPA</span>
              <span className="text-[#82D9FF] text-sm">{EDUCATION.cgpa}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 hud-panel-glow rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-[#8175FA]">
              CURRICULUM VITAE
            </span>
            <h3 className="font-display text-2xl font-semibold text-[#FFFFFF]">
              Resume &amp; Profile
            </h3>
            <p className="text-sm text-[#9199AC] leading-relaxed">
              Access the complete PDF resume with full academic, project, and
              professional history.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={EDUCATION.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-[#E8EDF5]/25 text-[#E8EDF5] font-hud text-xs tracking-wider hover:border-[#82D9FF] hover:text-[#82D9FF] transition-colors inline-flex items-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              VIEW RESUME
            </a>
            <a
              href={EDUCATION.resumePath}
              download="Jade-Teja-Resume.pdf"
              className="px-5 py-2.5 rounded-full bg-[#E8EDF5] text-[#030305] font-hud text-xs font-semibold tracking-wider hover:bg-[#82D9FF] transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              DOWNLOAD RESUME
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
