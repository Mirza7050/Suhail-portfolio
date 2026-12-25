import { Layers, FileText, MapPin, Languages } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import { PlaceholderText } from "@/components/PlaceholderText";

export function AboutSection() {
  const { about } = SITE_CONTENT;

  return (
    <section
      id="about"
      aria-label="About"
      className="relative scroll-mt-16 border-t border-[#D9FAF6]/14 bg-[#D9FAF6]/[0.02] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-10 border-b border-[#D9FAF6]/14 pb-5">
          <p
            data-build="wipe"
            data-build-label="TRACK"
            className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]"
          >
            {about.sectionCode}
          </p>
          <h2
            data-build="type"
            data-build-label="HEADING"
            className="font-display-cinema text-gloss-white text-[clamp(1.85rem,5.2vw,4rem)] font-extrabold"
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
                <div className="mb-4 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#82ECE4]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>{about.bioLabel}</span>
                </div>
                <p className="text-lg font-medium leading-relaxed text-[#f0fdfb]/96 sm:text-xl">
                  {about.bio}
                </p>
              </div>

              {/* Location & Languages metadata strip */}
              <div className="grid grid-cols-2 gap-4 border-t border-[#D9FAF6]/12 pt-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2ED4C7]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#82ECE4]/80">
                      {about.locationLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#f0fdfb]">
                      {about.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[#2ED4C7]" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#82ECE4]/80">
                      {about.languagesLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#f0fdfb]">
                      {about.languages.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* EDITING TOOLS rack (Skills removed) */}
          <div
            data-build="pop"
            data-build-label="TOOLS"
            className="clip-card lg:col-span-6"
          >
            <div className="flex h-full flex-col justify-center p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#82ECE4]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{about.softwareLabel}</span>
                </div>
                <span className="font-mono text-[10px] text-[#7fb8b3]">
                  BIN // TOOLS
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                {about.software.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center justify-center rounded-2xl border border-[#D9FAF6]/16 bg-[#041d20]/65 px-4 py-5 text-center text-sm font-bold tracking-[0.02em] text-[#f0fdfb] transition-colors hover:border-[#2ED4C7]/60 sm:text-base"
                  >
                    <PlaceholderText text={tool} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
