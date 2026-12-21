import { SITE_CONTENT } from "@/lib/content";

export function EditedForSection() {
  const { editedFor } = SITE_CONTENT;

  return (
    <section
      id="edited-for"
      aria-label="Edited For"
      className="relative scroll-mt-16 border-t border-white/12 bg-white/[0.015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Section header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#f5f0ec]/12 pb-5">
          <div>
            <p
              data-build="wipe"
              data-build-label="TRACK"
              className="mb-1 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#ff475a] sm:text-[11px]"
            >
              {editedFor.sectionCode}
            </p>
            <p className="font-script-accent mb-1 -rotate-1 text-3xl text-[#ff6b7c] sm:text-4xl">
              Trusted by
            </p>
            <h2
              data-build="type"
              data-build-label="HEADING"
              className="font-display-cinema text-gloss-white text-[clamp(2.8rem,9vw,5rem)]"
            >
              {editedFor.heading}
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#a59089]">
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
              {/* Circular avatar slot for logo or initials */}
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#ff293b]/45 shadow-[0_0_24px_rgba(220,20,36,0.22)]"
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, rgba(220, 20, 36, 0.35) 0%, rgba(24, 3, 7, 0.96) 76%)",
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
                  <span className="font-display-cinema text-xl tracking-[0.06em] text-[#f5f0ec]">
                    {client.initials}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                {client.name && (
                  <p className="truncate font-display-cinema text-xl tracking-[0.04em] text-[#f5f0ec]">
                    {client.name}
                  </p>
                )}
                <p
                  className={`truncate font-mono ${
                    client.name
                      ? "text-[11px] text-[#c9bbb5]"
                      : "text-xs font-medium text-[#f5f0ec]"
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
