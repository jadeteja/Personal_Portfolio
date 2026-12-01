import { PROFILE } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono text-xs tracking-[0.25em] text-[#82D9FF]">
            01 / THE ORIGIN
          </p>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-tight text-[#FFFFFF]">
            BEHIND THE CODE.
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[#E8EDF5]/85 leading-relaxed">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-4">
            {PROFILE.aboutHighlights.map((label) => (
              <span
                key={label}
                className="px-3.5 py-1.5 rounded-full hud-panel font-mono text-xs text-[#E8EDF5]/90 border border-[#E8EDF5]/15"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="hud-panel-glow rounded-2xl p-8 w-full max-w-sm space-y-6">
            <div className="w-20 h-20 rounded-full border border-[#82D9FF]/40 flex items-center justify-center bg-[#030305]">
              <span className="font-hud text-2xl font-bold tracking-[0.2em] text-[#82D9FF]">
                {PROFILE.initials}
              </span>
            </div>
            <div className="space-y-2 font-mono text-xs">
              <div className="flex justify-between text-[#9199AC]">
                <span>LOCATION</span>
                <span className="text-[#E8EDF5]">Hyderabad, India</span>
              </div>
              <div className="flex justify-between text-[#9199AC]">
                <span>PRIMARY STACK</span>
                <span className="text-[#E8EDF5]">Java / Spring / React</span>
              </div>
              <div className="flex justify-between text-[#9199AC]">
                <span>STATUS</span>
                <span className="text-[#82D9FF]">Open to Opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
