import { SITE_CONTENT, type EditedForGroup } from "@/lib/content";

function CreditGroupRow({ group }: { group: EditedForGroup }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#82ECE4]">
          <span className="text-[#2ED4C7]">{group.code} //</span>
          <span>{group.label}</span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#7fb8b3]">
          {String(group.items.length).padStart(2, "0")} CREDITS
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:gap-4">
        {group.items.map((client) => (
          <div
            key={client.id}
            data-build="pop"
            data-build-label={client.initials}
            className="clip-card flex items-center gap-3.5 p-4 xl:p-5"
          >
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#2ED4C7]/55 shadow-[0_0_24px_rgba(46,212,199,0.28)] xl:h-12 xl:w-12"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, rgba(46, 212, 199, 0.36) 0%, rgba(6, 44, 48, 0.96) 76%)",
              }}
            >
              {client.logoSrc ? (
                <img
                  src={client.logoSrc}
                  alt={client.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <span className="font-display-cinema text-base tracking-[0.04em] text-[#f0fdfb] xl:text-lg">
                  {client.initials}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <p className="font-display-cinema text-xs font-extrabold leading-[1.18] tracking-[-0.01em] text-[#f0fdfb] xl:text-[13px]">
                {client.name}
              </p>
              {client.subtitle && (
                <p className="mt-1 font-mono text-[11px] leading-snug text-[#bceae5] break-words">
                  {client.subtitle}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EditedForSection() {
  const { editedFor } = SITE_CONTENT;
  const totalCredits = editedFor.groups.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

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
              className="font-display-cinema text-gloss-white text-[clamp(1.95rem,5.6vw,4.2rem)] font-extrabold"
            >
              {editedFor.heading}
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#82ECE4]/80">
            CREDITS // {String(totalCredits).padStart(2, "0")}
          </span>
        </div>

        {/* Two structured rows: Brands & Creators */}
        <div className="flex flex-col gap-9 sm:gap-11">
          {editedFor.groups.map((group) => (
            <CreditGroupRow key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
