import { Scissors } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

export function ServicesTestimonialsSection() {
  const { services } = SITE_CONTENT;

  return (
    <section
      id="services"
      aria-label="Services"
      className="relative scroll-mt-16 border-t border-[#D9FAF6]/14 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-10 border-b border-[#D9FAF6]/14 pb-5">
          <p
            data-build="wipe"
            data-build-label="TRACK"
            className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]"
          >
            {services.sectionCode}
          </p>
          <h2
            data-build="type"
            data-build-label="HEADING"
            className="font-display-cinema text-gloss-white text-[clamp(1.95rem,5.6vw,4.2rem)] font-extrabold"
          >
            {services.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {services.items.map((service) => (
            <article
              key={service.id}
              data-build="pop"
              data-build-label={service.trackCode}
              className="clip-card flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-[#D9FAF6]/12 bg-[#062C30]/75 px-5 py-3">
                <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#2ED4C7]">
                  {service.trackCode}
                </span>
                <Scissors className="h-4 w-4 text-[#82ECE4]/80" />
              </div>

              <div className="flex flex-1 items-center p-7 sm:p-9">
                <h3 className="font-display-cinema text-xl font-black leading-[1.08] text-[#f0fdfb] sm:text-2xl">
                  {service.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
