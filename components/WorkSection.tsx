"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Film, Play, X, ExternalLink, Clock3, Sparkles, ArrowRight } from "lucide-react";
import { SITE_CONTENT, type WorkItem } from "@/lib/content";
import { isPlaceholderText, resolveVideoSource } from "@/lib/media";
import { PlaceholderText } from "@/components/PlaceholderText";

interface ClipCardProps {
  item: WorkItem;
  comingSoonLabel: string;
  onSelect: (item: WorkItem) => void;
}

function ClipCard({ item, comingSoonLabel, onSelect }: ClipCardProps) {
  const media = resolveVideoSource(item.video);
  const hasVideo = media.kind !== "empty";
  const [posterFailed, setPosterFailed] = useState(false);

  return (
    <article
      data-build="pop"
      data-build-label={item.clipCode}
      className="clip-card group flex flex-col overflow-hidden"
    >
      {/* Clip header bar */}
      <div className="flex items-center justify-between border-b border-[#D9FAF6]/12 bg-[#062C30]/75 px-3.5 py-2.5 font-mono text-[10px] tracking-[0.14em]">
        <div className="flex items-center gap-2 text-[#f0fdfb]/85">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2ED4C7]" />
          <span>{item.clipCode}</span>
          <span className="text-[#7fb8b3]">•</span>
          <span className="text-[#bceae5]">{item.category}</span>
        </div>
        <span className="text-[#7fb8b3]">{item.timecode}</span>
      </div>

      {/* Aspect-aware click-to-load media viewport */}
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="relative flex w-full cursor-pointer items-center justify-center overflow-hidden bg-[#03181b]/90 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2ED4C7]"
        aria-label={`${hasVideo ? "Play" : "Preview"} ${item.clipCode} ${item.category}`}
      >
        <div
          className={`relative flex w-full items-center justify-center overflow-hidden ${
            item.aspect === "9:16" ? "aspect-[4/5]" : "aspect-[16/9]"
          }`}
        >
          {/* Ambient blurred poster glow filling 9:16 side space (zero dead borders, zero caption cropping) */}
          {item.aspect === "9:16" && item.video.poster && !posterFailed && (
            <img
              src={item.video.poster}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-55 blur-2xl saturate-150"
              loading="lazy"
            />
          )}

          <div
            className={`relative z-10 flex flex-col items-center justify-center overflow-hidden transition-all duration-300 ${
              item.aspect === "9:16"
                ? "h-full aspect-[9/16] shadow-[0_0_32px_rgba(0,0,0,0.6)]"
                : "h-full w-full"
            }`}
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(15, 163, 168, 0.34) 0%, rgba(6, 44, 48, 0.94) 74%)",
            }}
          >
            {item.video.poster && !posterFailed ? (
              <img
                src={item.video.poster}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={() => setPosterFailed(true)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(217,250,246,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,250,246,0.16) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
            )}

            {/* Aspect ratio + source badge */}
            <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
              <span className="rounded border border-[#D9FAF6]/22 bg-[#041d20]/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#D9FAF6]/90">
                {item.aspect}
              </span>
              <span className="rounded border border-[#D9FAF6]/16 bg-[#041d20]/85 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#82ECE4]/90">
                {item.video.type}
              </span>
            </div>

            {hasVideo ? (
              <>
                {/* Subtle corner play indicator */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#D9FAF6]/30 bg-[#041d20]/75 text-[#f0fdfb] backdrop-blur-md transition-all duration-200 group-hover:border-[#82ECE4] group-hover:bg-[#2ED4C7] group-hover:text-[#041d20]"
                >
                  <Play className="ml-0.5 h-3 w-3 fill-current" />
                </span>

                {/* Clean hover-only play icon (zero text covering thumbnail) */}
                <span
                  aria-hidden="true"
                  className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#82ECE4]/60 bg-[#041d20]/75 text-[#f0fdfb] opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:bg-[#2ED4C7] group-hover:text-[#041d20] group-hover:opacity-100"
                >
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
              </>
            ) : (
              <div className="relative z-10 flex flex-col items-center gap-2.5 px-3 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9FAF6]/30 bg-[#062C30]/85 text-[#D9FAF6] shadow-lg">
                  <Film className="h-4 w-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D9FAF6]/90">
                  {comingSoonLabel}
                </span>
              </div>
            )}

            {/* Bottom duration tag (shown when populated) */}
            {!isPlaceholderText(item.duration) && (
              <div className="absolute right-2 bottom-2 z-10 flex items-center gap-1 rounded bg-[#041d20]/85 px-1.5 py-0.5 font-mono text-[9px] text-[#bceae5]">
                <Clock3 className="h-2.5 w-2.5" />
                <span>{item.duration}</span>
              </div>
            )}
          </div>
        </div>
      </button>

      {/* Metadata fields: [TITLE], [CLIENT], [ROLE] */}
      <div className="flex flex-1 flex-col gap-3 border-t border-[#D9FAF6]/12 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#82ECE4]/80">
            Title
          </div>
          <div className="text-sm font-medium text-[#f0fdfb]">
            <PlaceholderText text={item.title} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[#D9FAF6]/10 pt-3 text-xs">
          <div>
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#82ECE4]/80">
              Client
            </p>
            <PlaceholderText text={item.client} className="text-[11px]" />
          </div>
          <div>
            <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#82ECE4]/80">
              Role
            </p>
            <PlaceholderText text={item.role} className="text-[11px]" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function WorkSection() {
  const { work } = SITE_CONTENT;
  const [selectedClip, setSelectedClip] = useState<WorkItem | null>(null);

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
    <>
      {/* SECTION 1: 6 BEST LONG VIDEOS (16:9) */}
      <section
        id="long-videos"
        aria-label="Best Long Videos"
        className="relative scroll-mt-16 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 border-b border-[#D9FAF6]/14 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                data-build="wipe"
                data-build-label="TRACK"
                className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]"
              >
                {work.longVideos.sectionCode}
              </p>
              <h2
                data-build="type"
                data-build-label="HEADING"
                className="font-display-cinema text-gloss-white text-[clamp(1.9rem,5.4vw,4.1rem)] font-extrabold"
              >
                {work.longVideos.heading}
              </h2>
              <p
                data-build="wipe"
                className="mt-2.5 max-w-xl text-base font-medium text-[#bceae5] sm:text-lg"
              >
                {work.longVideos.subheading}
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#82ECE4]/80">
              16:9 MASTER // 06 CLIPS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {work.longVideos.items.map((item) => (
              <ClipCard
                key={item.id}
                item={item}
                comingSoonLabel={work.comingSoonLabel}
                onSelect={setSelectedClip}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: 6 BEST SHORT VIDEOS (9:16) + interactive "Dont Click or u will be Amazed" button */}
      <section
        id="short-videos"
        aria-label="Best Short Videos"
        className="relative scroll-mt-16 border-t border-[#D9FAF6]/12 bg-[#D9FAF6]/[0.015] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 border-b border-[#D9FAF6]/14 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                data-build="wipe"
                data-build-label="TRACK"
                className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]"
              >
                {work.shortVideos.sectionCode}
              </p>
              <h2
                data-build="type"
                data-build-label="HEADING"
                className="font-display-cinema text-gloss-white text-[clamp(1.9rem,5.4vw,4.1rem)] font-extrabold"
              >
                {work.shortVideos.heading}
              </h2>
              <p
                data-build="wipe"
                className="mt-2.5 max-w-xl text-base font-medium text-[#bceae5] sm:text-lg"
              >
                {work.shortVideos.subheading}
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#82ECE4]/80">
              9:16 VERTICAL // 06 CLIPS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {work.shortVideos.items.map((item) => (
              <ClipCard
                key={item.id}
                item={item}
                comingSoonLabel={work.comingSoonLabel}
                onSelect={setSelectedClip}
              />
            ))}
          </div>

          {/* Cool interactive button opening the blank categorized /more-shorts page */}
          <div
            data-build="pop"
            data-build-label="VAULT"
            className="mt-14 flex justify-center sm:mt-16"
          >
            <Link
              href={work.shortVideos.moreButton.href}
              className="amazed-btn group inline-flex max-w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-center font-mono text-[11px] font-extrabold uppercase tracking-[0.11em] text-[#1a0c02] sm:gap-3 sm:px-10 sm:py-4.5 sm:text-sm sm:tracking-[0.14em]"
            >
              <Sparkles className="relative z-10 h-4 w-4 shrink-0 fill-[#1a0c02]/15 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
              <span className="relative z-10">{work.shortVideos.moreButton.label}</span>
              <ArrowRight className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Click-to-load Video Player Modal */}
      {selectedClip && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#021214]/86 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${selectedClip.clipCode}`}
          onClick={() => setSelectedClip(null)}
        >
          <div
            className={`relative w-full overflow-hidden rounded-3xl border border-[#D9FAF6]/24 bg-[#062C30]/88 shadow-[inset_0_1px_0_rgba(217,250,246,0.38),0_30px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl backdrop-saturate-180 ${
              selectedClip.aspect === "9:16" ? "max-w-md" : "max-w-4xl"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal top bar */}
            <div className="flex items-center justify-between border-b border-[#D9FAF6]/14 bg-[#041d20]/85 px-4 py-3">
              <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#f0fdfb]">
                <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#2ED4C7]" />
                <span>{selectedClip.clipCode}</span>
                <span className="text-[#7fb8b3]">/</span>
                <span className="text-[#bceae5]">{selectedClip.aspect}</span>
                <span className="text-[#7fb8b3]">/</span>
                <span className="uppercase text-[#2ED4C7]">{selectedClip.video.type}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClip(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9FAF6]/18 text-[#bceae5] transition-colors hover:border-[#2ED4C7] hover:text-[#f0fdfb]"
                aria-label="Close video preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video viewport — media element mounts ONLY when modal opens */}
            <div
              className={`relative w-full bg-[#021214] ${
                selectedClip.aspect === "9:16" ? "mx-auto aspect-[9/16] max-h-[70vh]" : "aspect-[16/9]"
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
                    <p className="font-display-cinema text-3xl tracking-[0.06em] text-[#f0fdfb]">
                      {work.comingSoonLabel}
                    </p>
                    <p className="mx-auto max-w-sm text-sm text-[#bceae5]">
                      {work.emptyHint}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D9FAF6]/16 bg-[#062C30] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#f2c97d]">
                    <ExternalLink className="h-3 w-3" />
                    <span>Supported: local MP4 • YouTube • Google Drive</span>
                  </div>
                </div>
              )}
            </div>

            {/* Modal footer metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D9FAF6]/14 bg-[#041d20]/90 px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                <PlaceholderText text={selectedClip.title} />
                <PlaceholderText text={selectedClip.client} className="text-[11px]" />
                <PlaceholderText text={selectedClip.role} className="text-[11px]" />
              </div>
              <span className="font-mono text-[10px] text-[#7fb8b3]">
                {selectedClip.timecode}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
