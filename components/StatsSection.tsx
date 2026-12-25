import { SITE_CONTENT } from "@/lib/content";
import { PlaceholderText } from "@/components/PlaceholderText";

export function StatsSection() {
  const { stats } = SITE_CONTENT;

  return (
    <section
      aria-label="Statistics"
      className="relative border-y border-[#D9FAF6]/14 bg-[#D9FAF6]/[0.015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Section header strip */}
        <div
          data-build="wipe"
          data-build-label="TRACK"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D9FAF6]/12 pb-4 sm:mb-10"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#2ED4C7]">
              {stats.sectionCode}
            </span>
            <h2 className="font-display-cinema text-gloss-white text-[clamp(1.65rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.02em]">
              {stats.heading}
            </h2>
          </div>
          <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#82ECE4]/85">
            KEYFRAMES // 03
          </span>
        </div>

        {/* 3 Real Stat clip blocks — BIG & BOLD */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {stats.items.map((stat) => (
            <div
              key={stat.id}
              data-build="pop"
              data-build-label="STAT"
              className="clip-card overflow-hidden"
            >
              <div className="sprocket-bar h-2 w-full opacity-60" aria-hidden="true" />
              <div className="flex flex-col gap-3 p-7 sm:p-9">
                <div className="flex items-center justify-between font-mono text-[11px] font-bold tracking-[0.18em] text-[#82ECE4]/85">
                  <span>{stat.tag}</span>
                  <span className="h-2 w-2 rounded-full bg-[#2ED4C7]" />
                </div>

                <div className="font-display-cinema text-gloss-accent whitespace-nowrap text-[clamp(2.4rem,4.6vw,4.1rem)] font-black leading-[1.02]">
                  <PlaceholderText text={stat.value} />
                </div>

                <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#f0fdfb] sm:text-base">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
