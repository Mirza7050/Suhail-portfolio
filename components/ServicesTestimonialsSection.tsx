import {
  Briefcase,
  Camera,
  Clapperboard,
  Compass,
  Film,
  MonitorPlay,
  Scissors,
  Sparkles,
  Target,
} from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

const SERVICE_ICONS: Record<string, typeof Scissors> = {
  "service-1": Scissors,
  "service-2": Briefcase,
  "service-3": Sparkles,
  "service-4": Target,
  "service-5": Compass,
  "service-6": Clapperboard,
  "service-7": Camera,
  "service-8": MonitorPlay,
  "service-9": Film,
};

export function ServicesTestimonialsSection() {
  const { services } = SITE_CONTENT;

  return (
    <section
      id="services"
      aria-label="Services"
      className="relative scroll-mt-16 border-t border-[#D6FAFD]/14 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-10 border-b border-[#D6FAFD]/14 pb-5">
          <p
            data-build="wipe"
            data-build-label="TRACK"
            className="mb-1.5 font-mono text-[10px] font-black tracking-[0.24em] text-[#0FC0D0] sm:text-[11px]"
          >
            {services.sectionCode}
          </p>
          <h2
            data-build="type"
            data-build-label="HEADING"
            className="font-display-cinema text-gloss-white text-[clamp(1.95rem,5.6vw,4.2rem)] font-black"
          >
            {services.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.items.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Scissors;
            return (
              <article
                key={service.id}
                data-build="pop"
                data-build-label={service.trackCode}
                className="clip-card flex h-full flex-col overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-[#D6FAFD]/12 bg-[#021E22]/75 px-5 py-3">
                  <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#0FC0D0]">
                    {service.trackCode}
                  </span>
                  <Icon className="h-4 w-4 text-[#6EE0EC]/85" />
                </div>

                <div className="flex flex-1 items-center p-7 sm:p-8 lg:p-9">
                  <h3 className="font-display-cinema text-lg font-black leading-[1.12] text-[#F1FDFF] sm:text-xl lg:text-[22px]">
                    {service.title}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
