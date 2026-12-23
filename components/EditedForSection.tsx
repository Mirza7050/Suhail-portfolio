import { SITE_CONTENT } from "@/lib/content";

export function EditedForSection() {
  const { editedFor } = SITE_CONTENT;

  return (
    <section
      id="edited-for"
      aria-label="Edited For"
      className="relative scroll-mt-16 border-t border-[#D9FAF6]/14 bg-[#D9FAF6]/[0.015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Section header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#D9FAF6]/14 pb-5">
          <div>
            <p
              data-build="wipe"
              data-build-label="TRACK"
              className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]"
            >
              {editedFor.sectionCode}
            </p>
            <h2
              data-build="type"
              data-build-label="HEADING"
              className="font-display-cinema text-gloss-white text-[clamp(1.8rem,5.4vw,3.8rem)] font-black"
            >
              {editedFor.heading}
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#82ECE4]/80">
            CREDITS // {String(editedFor.items.length).padStart(2, "0")}
          </span>
        </div>

        {/* Client credit cards with circular initials (or logo when added in lib/content.ts) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {editedFor.items.map((client) => (
            <div
              key={client.id}
              data-build="pop"
              data-build-label={client.initials}
              className="clip-card flex items-center gap-4 p-5 sm:p-6"
            >
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#2ED4C7]/55 shadow-[0_0_24px_rgba(46,212,199,0.28)]"
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, rgba(46, 212, 199, 0.36) 0%, rgba(6, 44, 48, 0.96) 76%)",
                }}
              >
                {client.logoSrc ? (
                  <img
                    src={client.logoSrc}
                    alt={client.name ?? client.handle}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <span className="font-display-cinema text-xl tracking-[0.06em] text-[#f0fdfb]">
                    {client.initials}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                {client.name && (
                  <p className="truncate font-display-cinema text-sm font-black tracking-[-0.01em] text-[#f0fdfb] sm:text-base">
                    {client.name}
                  </p>
                )}
                <p
                  className={`truncate font-mono ${
                    client.name
                      ? "text-xs text-[#bceae5]"
                      : "text-sm font-semibold text-[#f0fdfb]"
                  }`}
                >
                  {client.handle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
