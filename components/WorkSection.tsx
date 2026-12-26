"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Film,
  Play,
  X,
  Clock3,
  Sparkles,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { SITE_CONTENT, type WorkItem } from "@/lib/content";
import { isPlaceholderText, resolveVideoSource } from "@/lib/media";
import { PlaceholderText } from "@/components/PlaceholderText";

interface ClipCardProps {
  item: WorkItem;
  comingSoonLabel: string;
  isPlaying: boolean;
  onStartPlay: (id: string) => void;
  onStopPlay: () => void;
}

function ClipCard({
  item,
  comingSoonLabel,
  isPlaying,
  onStartPlay,
  onStopPlay,
}: ClipCardProps) {
  const media = resolveVideoSource(item.video);
  const hasVideo = media.kind !== "empty" && Boolean(media.url);
  const [posterFailed, setPosterFailed] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [useFallbackEmbed, setUseFallbackEmbed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      setBuffering(false);
      setUseFallbackEmbed(false);
      return;
    }

    if (media.kind === "mp4" && !useFallbackEmbed) {
      setBuffering(true);
      const vid = videoRef.current;
      if (vid) {
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // Autoplay rejected only in rare browser policy cases; native controls remain clickable
            setBuffering(false);
          });
        }
      }
    }
  }, [isPlaying, media.kind, useFallbackEmbed]);

  const handleMp4Error = () => {
    if (media.fallbackUrl) {
      setUseFallbackEmbed(true);
      setBuffering(false);
    } else {
      setBuffering(false);
    }
  };

  return (
    <article
      data-build="pop"
      data-build-label={item.clipCode}
      className="clip-card group flex flex-col overflow-hidden"
    >
      {/* Clip header bar */}
      <div className="flex items-center justify-between border-b border-[#D6FAFD]/12 bg-[#021E22]/75 px-3.5 py-2.5 font-mono text-[10px] tracking-[0.14em] md:py-2">
        <div className="flex items-center gap-2 text-[#F1FDFF]/85">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPlaying ? "rec-dot bg-[#6EE0EC]" : "bg-[#0FC0D0]"
            }`}
          />
          <span>{item.clipCode}</span>
          <span className="text-[#5C9BA3]">•</span>
          <span className="text-[#A6DCE3]">{item.category}</span>
        </div>
        <span className="text-[#5C9BA3]">{item.timecode}</span>
      </div>

      {/* Inline one-tap media viewport (compact height on laptop/desktop so full card fits viewport; mobile unchanged) */}
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-[#011215]/90 ${
          item.aspect === "9:16"
            ? "aspect-[4/5] md:aspect-auto md:h-[360px] lg:h-[390px]"
            : "aspect-[16/9] md:aspect-auto md:h-[210px] lg:h-[225px]"
        }`}
      >
        {/* Ambient blurred poster glow filling 9:16 side space */}
        {item.aspect === "9:16" && media.poster && !posterFailed && (
          <img
            src={media.poster}
            alt=""
            aria-hidden="true"
            onError={() => setPosterFailed(true)}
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
              "radial-gradient(circle at 50% 40%, rgba(2, 110, 120, 0.34) 0%, rgba(2, 30, 34, 0.94) 74%)",
          }}
        >
          {isPlaying && hasVideo ? (
            <>
              {/* Close inline player button */}
              <button
                type="button"
                onClick={onStopPlay}
                className="absolute top-2 right-2 z-30 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#D6FAFD]/35 bg-[#011316]/85 text-[#F1FDFF] backdrop-blur-md transition-colors hover:border-[#6EE0EC] hover:bg-[#0FC0D0] hover:text-[#011316]"
                aria-label={`Close ${item.title}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>

              {media.kind === "mp4" && !useFallbackEmbed && media.url ? (
                <>
                  <video
                    ref={videoRef}
                    src={media.url}
                    poster={media.poster}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    controlsList="nodownload"
                    onWaiting={() => setBuffering(true)}
                    onPlaying={() => setBuffering(false)}
                    onCanPlay={() => setBuffering(false)}
                    onError={handleMp4Error}
                    className="h-full w-full bg-[#010d10] object-contain"
                  />
                  {buffering && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#010d10]/35"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6EE0EC]/45 bg-[#011316]/80 text-[#6EE0EC] shadow-lg backdrop-blur-md">
                        <Loader2 className="h-5 w-5 animate-spin" />
                      </span>
                    </div>
                  )}
                </>
              ) : (
                <iframe
                  src={useFallbackEmbed && media.fallbackUrl ? media.fallbackUrl : media.url ?? ""}
                  title={`${item.title} video player`}
                  className="h-full w-full border-0 bg-[#010d10]"
                  allow="autoplay; encrypted-media; picture-in-picture"
                />
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={() => hasVideo && onStartPlay(item.id)}
              disabled={!hasVideo}
              className={`relative flex h-full w-full items-center justify-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0FC0D0] ${
                hasVideo ? "cursor-pointer" : "cursor-default"
              }`}
              aria-label={`${hasVideo ? "Play" : "Unavailable"} ${item.title}`}
            >
              {media.poster && !posterFailed ? (
                <img
                  src={media.poster}
                  alt={item.title}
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
                      "linear-gradient(to right, rgba(214,250,253,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,250,253,0.16) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
              )}

              {/* Aspect ratio badge only (no Drive/source text) */}
              <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
                <span className="rounded border border-[#D6FAFD]/22 bg-[#011316]/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#D6FAFD]/90">
                  {item.aspect}
                </span>
              </div>

              {hasVideo ? (
                <>
                  {/* Always-visible compact play badge */}
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#D6FAFD]/30 bg-[#011316]/75 text-[#F1FDFF] backdrop-blur-md transition-all duration-200 group-hover:border-[#6EE0EC] group-hover:bg-[#0FC0D0] group-hover:text-[#011316]"
                  >
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  </span>

                  {/* Hover play icon */}
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#6EE0EC]/60 bg-[#011316]/75 text-[#F1FDFF] opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0FC0D0] group-hover:text-[#011316] group-hover:opacity-100"
                  >
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </>
              ) : (
                <div className="relative z-10 flex flex-col items-center gap-2.5 px-3 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6FAFD]/30 bg-[#021E22]/85 text-[#D6FAFD] shadow-lg">
                    <Film className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6FAFD]/90">
                    {comingSoonLabel}
                  </span>
                </div>
              )}

              {/* Bottom duration tag (shown when populated) */}
              {!isPlaceholderText(item.duration) && (
                <div className="absolute right-2 bottom-2 z-10 flex items-center gap-1 rounded bg-[#011316]/85 px-1.5 py-0.5 font-mono text-[9px] text-[#A6DCE3]">
                  <Clock3 className="h-2.5 w-2.5" />
                  <span>{item.duration}</span>
                </div>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Title only (Client and Role removed) */}
      <div className="flex flex-1 items-center border-t border-[#D6FAFD]/12 p-4 md:p-3">
        <div className="text-sm font-bold leading-snug text-[#F1FDFF]">
          <PlaceholderText text={item.title} />
        </div>
      </div>
    </article>
  );
}

export function WorkSection() {
  const { work } = SITE_CONTENT;
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <>
      {/* SECTION 1: 6 BEST LONG VIDEOS (16:9) */}
      <section
        id="long-videos"
        aria-label="Best Long Videos"
        className="relative scroll-mt-16 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 border-b border-[#D6FAFD]/14 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                data-build="wipe"
                data-build-label="TRACK"
                className="mb-1.5 font-mono text-[10px] font-black tracking-[0.24em] text-[#0FC0D0] sm:text-[11px]"
              >
                {work.longVideos.sectionCode}
              </p>
              <h2
                data-build="type"
                data-build-label="HEADING"
                className="font-display-cinema text-gloss-white text-[clamp(1.9rem,5.4vw,4.1rem)] font-black"
              >
                {work.longVideos.heading}
              </h2>
              <p
                data-build="wipe"
                className="mt-2.5 max-w-xl text-base font-bold text-[#A6DCE3] sm:text-lg"
              >
                {work.longVideos.subheading}
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#6EE0EC]/80">
              16:9 MASTER // 06 CLIPS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {work.longVideos.items.map((item) => (
              <ClipCard
                key={item.id}
                item={item}
                comingSoonLabel={work.comingSoonLabel}
                isPlaying={playingId === item.id}
                onStartPlay={setPlayingId}
                onStopPlay={() => setPlayingId(null)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: 6 BEST SHORT VIDEOS (9:16) + interactive "Dont Click or u will be Amazed" button */}
      <section
        id="short-videos"
        aria-label="Best Short Videos"
        className="relative scroll-mt-16 border-t border-[#D6FAFD]/12 bg-[#D6FAFD]/[0.015] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 border-b border-[#D6FAFD]/14 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                data-build="wipe"
                data-build-label="TRACK"
                className="mb-1.5 font-mono text-[10px] font-black tracking-[0.24em] text-[#0FC0D0] sm:text-[11px]"
              >
                {work.shortVideos.sectionCode}
              </p>
              <h2
                data-build="type"
                data-build-label="HEADING"
                className="font-display-cinema text-gloss-white text-[clamp(1.9rem,5.4vw,4.1rem)] font-black"
              >
                {work.shortVideos.heading}
              </h2>
              <p
                data-build="wipe"
                className="mt-2.5 max-w-xl text-base font-bold text-[#A6DCE3] sm:text-lg"
              >
                {work.shortVideos.subheading}
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#6EE0EC]/80">
              9:16 VERTICAL // 06 CLIPS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {work.shortVideos.items.map((item) => (
              <ClipCard
                key={item.id}
                item={item}
                comingSoonLabel={work.comingSoonLabel}
                isPlaying={playingId === item.id}
                onStartPlay={setPlayingId}
                onStopPlay={() => setPlayingId(null)}
              />
            ))}
          </div>

          {/* Cool interactive button opening the categorized /more-shorts page */}
          <div
            data-build="pop"
            data-build-label="VAULT"
            className="mt-14 flex justify-center sm:mt-16"
          >
            <Link
              href={work.shortVideos.moreButton.href}
              className="amazed-btn group inline-flex max-w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-center font-mono text-[11px] font-black uppercase tracking-[0.11em] text-[#1a0c02] sm:gap-3 sm:px-10 sm:py-4.5 sm:text-sm sm:tracking-[0.14em]"
            >
              <Sparkles className="relative z-10 h-4 w-4 shrink-0 fill-[#1a0c02]/15 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
              <span className="relative z-10">{work.shortVideos.moreButton.label}</span>
              <ArrowRight className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
