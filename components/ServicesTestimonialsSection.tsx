import { Scissors, Quote } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import { PlaceholderText } from "@/components/PlaceholderText";

export function ServicesTestimonialsSection() {
  const { services, testimonials } = SITE_CONTENT;

  return (
    <>
      {/* SERVICES */}
      <section
        id="services"
        aria-label="Services"
        className="relative scroll-mt-16 border-t border-[#f5f0ec]/10 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="mb-10 border-b border-[#f5f0ec]/12 pb-5">
            <p
              data-build="wipe"
              data-build-label="TRACK"
              className="mb-1 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#ff475a] sm:text-[11px]"
            >
              {services.sectionCode}
            </p>
            <p className="font-script-accent mb-1 -rotate-1 text-3xl text-[#ff6b7c] sm:text-4xl">
              What I craft
            </p>
            <h2
              data-build="type"
              data-build-label="HEADING"
              className="font-display-cinema text-gloss-white text-[clamp(3rem,10vw,5.5rem)]"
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
                className="clip-card flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-[#f5f0ec]/10 bg-[#1c0307]/85 px-4 py-2.5">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#ff3b4c]">
                    {service.trackCode}
                  </span>
                  <Scissors className="h-3.5 w-3.5 text-[#8c7771]" />
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                  <h3 className="font-display-cinema text-3xl text-[#f5f0ec] sm:text-4xl">
                    <PlaceholderText
                      text={service.title}
                      className="text-[0.65em] tracking-[0.06em]"
                    />
                  </h3>
                  <p className="text-sm leading-relaxed text-[#c9bbb5]">
                    <PlaceholderText text={service.description} className="text-xs" />
                  </p>
                </div>

                <div className="border-t border-[#f5f0ec]/10 bg-[#0d0204]/75 px-6 py-3.5 font-mono text-[11px]">
                  <span className="mr-2 uppercase tracking-[0.14em] text-[#8c7771]">
                    Output:
                  </span>
                  <PlaceholderText text={service.deliverable} className="text-[10px]" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        aria-label="Testimonials"
        className="relative border-t border-white/12 bg-white/[0.015] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#f5f0ec]/12 pb-5">
            <div>
              <p
                data-build="wipe"
                data-build-label="TRACK"
                className="mb-1 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#ff475a] sm:text-[11px]"
              >
                {testimonials.sectionCode}
              </p>
              <p className="font-script-accent mb-1 -rotate-1 text-3xl text-[#ff6b7c] sm:text-4xl">
                Feedback reel
              </p>
              <h2
                data-build="type"
                data-build-label="HEADING"
                className="font-display-cinema text-gloss-white text-[clamp(2.8rem,9vw,5rem)]"
              >
                {testimonials.heading}
              </h2>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#8c7771]">
              AUDIO // FEEDBACK
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {testimonials.items.map((item) => (
              <blockquote
                key={item.id}
                data-build="pop"
                data-build-label={item.clipCode}
                className="clip-card flex flex-col justify-between gap-6 p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <Quote className="h-7 w-7 shrink-0 text-[#dc1424]/75" />
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#8c7771]">
                    {item.clipCode}
                  </span>
                </div>

                <p className="min-h-[60px] text-lg leading-relaxed text-[#f5f0ec] sm:text-xl">
                  <PlaceholderText text={item.quote} className="text-sm sm:text-base" />
                </p>

                <footer className="flex flex-wrap items-center gap-3 border-t border-[#f5f0ec]/10 pt-4">
                  <PlaceholderText text={item.clientName} className="text-xs" />
                  <span className="text-[#8c7771]">•</span>
                  <PlaceholderText text={item.clientRole} className="text-[11px]" />
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
