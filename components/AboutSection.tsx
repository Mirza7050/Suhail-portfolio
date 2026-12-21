import { Layers, SlidersHorizontal, FileText, MapPin, Languages } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import { PlaceholderText } from "@/components/PlaceholderText";

export function AboutSection() {
  const { about } = SITE_CONTENT;

  return (
    <section
      id="about"
      aria-label="About"
      className="relative scroll-mt-16 border-t border-white/12 bg-white/[0.02] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-10 border-b border-[#f5f0ec]/12 pb-5">
          <p
            data-build="wipe"
            data-build-label="TRACK"
            className="mb-1 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#ff475a] sm:text-[11px]"
          >
            {about.sectionCode}
          </p>
          <p className="font-script-accent mb-1 -rotate-1 text-3xl text-[#ff6b7c] sm:text-4xl">
            Behind the timeline
          </p>
          <h2
            data-build="type"
            data-build-label="HEADING"
            className="font-display-cinema text-gloss-white text-[clamp(3rem,10vw,5.5rem)]"
          >
            {about.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* BIO inspector panel */}
          <div
            data-build="pop"
            data-build-label="BIO"
            className="clip-card lg:col-span-6"
          >
            <div className="sprocket-bar h-2 w-full opacity-55" aria-hidden="true" />
            <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
              <div>
                <div className="mb-4 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff3b4c]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>{about.bioLabel}</span>
                </div>
                <p className="text-base leading-relaxed text-[#f5f0ec]/92 sm:text-lg">
                  {about.bio}
                </p>
              </div>

              {/* Location & Languages metadata strip */}
              <div className="grid grid-cols-2 gap-4 border-t border-[#f5f0ec]/10 pt-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff3b4c]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#a59089]">
                      {about.locationLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#f5f0ec]">
                      {about.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[#ff3b4c]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#a59089]">
                      {about.languagesLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#f5f0ec]">
                      {about.languages.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Software & Skills column */}
          <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
            {/* EDITING TOOLS rack */}
            <div
              data-build="pop"
              data-build-label="TOOLS"
              className="clip-card"
            >
              <div className="p-6 sm:p-7">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff3b4c]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{about.softwareLabel}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#a59089]">
                    BIN // TOOLS
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {about.software.map((tool) => (
                    <div
                      key={tool}
                      className="flex items-center justify-center border border-[#f5f0ec]/16 bg-[#0c0103]/75 px-3 py-3 text-center font-mono text-xs text-[#f5f0ec] transition-colors hover:border-[#ff293b]/55"
                    >
                      <PlaceholderText text={tool} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SKILLS rack */}
            <div
              data-build="pop"
              data-build-label="SKILLS"
              className="clip-card"
            >
              <div className="p-6 sm:p-7">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff3b4c]">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>{about.skillsLabel}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#a59089]">
                    FX // STACK
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {about.skills.map((skill, index) => (
                    <div
                      key={`${skill}-${index}`}
                      className="border border-[#f5f0ec]/12 bg-[#0c0103]/75 px-3 py-2 text-xs"
                    >
                      <PlaceholderText text={skill} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
