"use client";

import { useEffect, useState } from "react";
import { Film, Play, X, ExternalLink, Clock3 } from "lucide-react";
import { SITE_CONTENT, type WorkItem } from "@/lib/content";
import { resolveVideoSource } from "@/lib/media";
import { PlaceholderText } from "@/components/PlaceholderText";

type FilterTab = (typeof SITE_CONTENT.work.tabs)[number];

export function WorkSection() {
  const { work } = SITE_CONTENT;
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [selectedClip, setSelectedClip] = useState<WorkItem | null>(null);

  const visibleItems =
    activeTab === "All"
      ? work.items
      : work.items.filter((item) => item.category === activeTab);

  // Ask the engine to snap/register any newly mounted filter cards cleanly
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("suhail:rescan"));
  }, [activeTab]);

  // Close video modal with Escape
  useEffect(() => {
    if (!selectedClip) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedClip(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedClip]);

  const resolvedSelected = selectedClip ? resolveVideoSource(selectedClip.video) : null;

  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="relative scroll-mt-16 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col gap-5 border-b border-[#f5f0ec]/12 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-build="wipe"
              data-build-label="TRACK"
              className="mb-1 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#ff475a] sm:text-[11px]"
            >
              {work.sectionCode}
            </p>
            <p className="font-script-accent mb-1 -rotate-1 text-3xl text-[#ff6b7c] sm:text-4xl">
              Featured cuts
            </p>
            <h2
              data-build="type"
              data-build-label="HEADING"
              className="font-display-cinema text-gloss-white text-[clamp(3rem,10vw,5.5rem)]"
            >
              {work.heading}
            </h2>
            <p
              data-build="wipe"
              className="mt-2 max-w-xl text-sm text-[#c9bbb5] sm:text-[15px]"
            >
              {work.subheading}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            data-build="pop"
            data-build-label="FILTER"
            role="tablist"
            aria-label="Filter work by category"
            className="flex flex-wrap gap-1.5 sm:gap-2"
          >
            {work.tabs.map((tab) => {
              const count =
                tab === "All"
                  ? work.items.length
                  : work.items.filter((i) => i.category === tab).length;
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur-xl transition-all duration-200 active:scale-95 sm:px-4 ${
                    isActive
                      ? "border-white/45 bg-gradient-to-b from-[#ff475a] to-[#c91026] text-[#f8f3f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_0_24px_rgba(255,58,79,0.42)]"
                      : "border-white/18 bg-white/[0.07] text-[#d6c8c3] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:border-white/36 hover:bg-white/[0.15] hover:text-[#f8f3f0]"
                  }`}
                >
                  <span>{tab}</span>
                  <span className={`text-[9px] ${isActive ? "text-[#f5f0ec]/85" : "text-[#8c7771]"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clip Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleItems.map((item) => {
            const media = resolveVideoSource(item.video);
            const hasVideo = media.kind !== "empty";

            return (
              <article
                key={item.id}
                data-build="pop"
                data-build-label={item.clipCode}
                className="clip-card group flex flex-col overflow-hidden"
              >
                {/* Clip header bar */}
                <div className="flex items-center justify-between border-b border-[#f5f0ec]/10 bg-[#1a0307]/85 px-3 py-2 font-mono text-[10px] tracking-[0.14em]">
                  <div className="flex items-center gap-2 text-[#f5f0ec]/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff293b]" />
                    <span>{item.clipCode}</span>
                    <span className="text-[#8c7771]">•</span>
                    <span className="text-[#c9bbb5]">{item.category}</span>
                  </div>
                  <span className="text-[#8c7771]">{item.timecode}</span>
                </div>

                {/* Aspect-aware click-to-load media viewport */}
                <button
                  type="button"
                  onClick={() => setSelectedClip(item)}
                  className="relative flex w-full cursor-pointer items-center justify-center overflow-hidden bg-[#0b0103] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff293b]"
                  aria-label={`${hasVideo ? "Play" : "Preview"} ${item.clipCode} ${item.category}`}
                >
                  {/* Visual frame keeps balanced card rhythm while unmistakably honoring 9:16 and 16:9 */}
                  <div className="flex aspect-[4/5] w-full items-center justify-center p-4 sm:aspect-[4/4]">
                    <div
                      className={`relative flex flex-col items-center justify-center overflow-hidden border border-[#f5f0ec]/16 transition-all duration-300 group-hover:border-[#ff293b]/70 ${
                        item.aspect === "9:16"
                          ? "h-full aspect-[9/16]"
                          : "w-full aspect-[16/9]"
                      }`}
                      style={{
                        background:
                          "radial-gradient(circle at 50% 42%, rgba(158, 11, 22, 0.34) 0%, rgba(18, 2, 5, 0.94) 72%)",
                      }}
                    >
                      {/* Optional poster when provided */}
                      {item.video.poster ? (
                        <img
                          src={item.video.poster}
                          alt={item.title}
                          className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        /* Subtle filmstrip grid lines inside empty frame */
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(245,240,236,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,240,236,0.14) 1px, transparent 1px)",
                            backgroundSize: "24px 24px",
                          }}
                        />
                      )}

                      {/* Aspect ratio + source badge */}
                      <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
                        <span className="border border-[#f5f0ec]/20 bg-[#0d0204]/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#f5f0ec]/85">
                          {item.aspect}
                        </span>
                        <span className="border border-[#f5f0ec]/15 bg-[#0d0204]/85 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#c9bbb5]/80">
                          {item.video.type}
                        </span>
                      </div>

                      {/* Center play CTA / coming soon */}
                      <div className="relative z-10 flex flex-col items-center gap-2.5 px-3 text-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f5f0ec]/30 bg-[#140205]/80 text-[#f5f0ec] shadow-lg transition-all duration-200 group-hover:scale-110 group-hover:border-[#ff293b] group-hover:bg-[#dc1424]">
                          {hasVideo ? (
                            <Play className="ml-0.5 h-4 w-4 fill-current" />
                          ) : (
                            <Film className="h-4 w-4" />
                          )}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5f0ec]/88">
                          {hasVideo ? "Click to load video" : work.comingSoonLabel}
                        </span>
                      </div>

                      {/* Bottom duration tag */}
                      <div className="absolute right-2 bottom-2 z-10 flex items-center gap-1 bg-[#0d0204]/85 px-1.5 py-0.5 font-mono text-[9px] text-[#c9bbb5]">
                        <Clock3 className="h-2.5 w-2.5" />
                        <span>{item.duration}</span>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Metadata fields: [TITLE], [CLIENT], [ROLE] */}
                <div className="flex flex-1 flex-col gap-3 border-t border-[#f5f0ec]/10 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a59089]">
                      Title
                    </div>
                    <div className="text-sm font-medium text-[#f5f0ec]">
                      <PlaceholderText text={item.title} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-[#f5f0ec]/8 pt-3 text-xs">
                    <div>
                      <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#a59089]">
                        Client
                      </p>
                      <PlaceholderText text={item.client} className="text-[11px]" />
                    </div>
                    <div>
                      <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#a59089]">
                        Role
                      </p>
                      <PlaceholderText text={item.role} className="text-[11px]" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Click-to-load Video Player Modal */}
      {selectedClip && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/86 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${selectedClip.clipCode}`}
          onClick={() => setSelectedClip(null)}
        >
          <div
            className={`relative w-full overflow-hidden rounded-3xl border border-white/24 bg-[#1c0409]/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.36),0_30px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl backdrop-saturate-180 ${
              selectedClip.aspect === "9:16" ? "max-w-md" : "max-w-4xl"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal top bar */}
            <div className="flex items-center justify-between border-b border-[#f5f0ec]/12 bg-[#1b0307] px-4 py-3">
              <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#f5f0ec]">
                <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#ff293b]" />
                <span>{selectedClip.clipCode}</span>
                <span className="text-[#8c7771]">/</span>
                <span className="text-[#c9bbb5]">{selectedClip.aspect}</span>
                <span className="text-[#8c7771]">/</span>
                <span className="uppercase text-[#ff3b4c]">{selectedClip.video.type}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClip(null)}
                className="flex h-8 w-8 items-center justify-center border border-[#f5f0ec]/15 text-[#c9bbb5] transition-colors hover:border-[#ff293b] hover:text-[#f5f0ec]"
                aria-label="Close video preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video viewport — media element mounts ONLY when modal opens */}
            <div
              className={`relative w-full bg-black ${
                selectedClip.aspect === "9:16" ? "aspect-[9/16] max-h-[70vh] mx-auto" : "aspect-[16/9]"
              }`}
            >
              {resolvedSelected?.kind === "mp4" && resolvedSelected.url && (
                <video
                  src={resolvedSelected.url}
                  poster={selectedClip.video.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              )}

              {resolvedSelected?.kind === "iframe" && resolvedSelected.url && (
                <iframe
                  src={resolvedSelected.url}
                  title={`${selectedClip.title} video player`}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              )}

              {resolvedSelected?.kind === "empty" && (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#f2c97d]/45 bg-[#f2c97d]/8 text-[#f2c97d]">
                    <Film className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-display-cinema text-3xl tracking-[0.06em] text-[#f5f0ec]">
                      {work.comingSoonLabel}
                    </p>
                    <p className="mx-auto max-w-sm text-sm text-[#c9bbb5]">
                      {work.emptyHint}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 border border-[#f5f0ec]/15 bg-[#1a0307] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#f2c97d]">
                    <ExternalLink className="h-3 w-3" />
                    <span>Supported: local MP4 • YouTube • Google Drive</span>
                  </div>
                </div>
              )}
            </div>

            {/* Modal footer metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f5f0ec]/12 bg-[#140205] px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                <PlaceholderText text={selectedClip.title} />
                <PlaceholderText text={selectedClip.client} className="text-[11px]" />
                <PlaceholderText text={selectedClip.role} className="text-[11px]" />
              </div>
              <span className="font-mono text-[10px] text-[#8c7771]">
                {selectedClip.timecode}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
