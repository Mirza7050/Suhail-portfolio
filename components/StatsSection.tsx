import { SITE_CONTENT } from "@/lib/content";
import { PlaceholderText } from "@/components/PlaceholderText";

export function StatsSection() {
  const { stats } = SITE_CONTENT;

  return (
    <section
      aria-label="Statistics"
      className="relative border-y border-white/12 bg-white/[0.015] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Section header strip */}
        <div
          data-build="wipe"
          data-build-label="TRACK"
          className="mb-8 flex items-center justify-between gap-4 border-b border-[#f5f0ec]/10 pb-3 sm:mb-10"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#ff293b]">
              {stats.sectionCode}
            </span>
            <h2 className="font-display-cinema text-2xl tracking-[0.08em] text-[#f5f0ec] sm:text-3xl">
              {stats.heading}
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#8c7771]">
            KEYFRAMES // 03
          </span>
        </div>

        {/* 3 Stat clip blocks */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {stats.items.map((stat) => (
            <div
              key={stat.id}
              data-build="pop"
              data-build-label="STAT"
              className="clip-card overflow-hidden"
            >
              {/* Sprocket top rail */}
              <div className="sprocket-bar h-2 w-full opacity-60" aria-hidden="true" />
              <div className="flex flex-col gap-3 p-6 sm:p-8">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#8c7771]">
                  <span>{stat.tag}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#dc1424]/75" />
                </div>

                <div className="font-display-cinema text-4xl text-[#f5f0ec] sm:text-5xl lg:text-6xl">
                  <PlaceholderText
                    text={stat.value}
                    className="text-[0.58em] tracking-[0.08em] align-middle"
                  />
                </div>

                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#c9bbb5]">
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
