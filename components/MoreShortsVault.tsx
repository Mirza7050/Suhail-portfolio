"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Clock3,
  Film,
  Loader2,
  Play,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { PlaceholderText } from "@/components/PlaceholderText";
import {
  SITE_CONTENT,
  type VaultCategory,
  type VaultClipItem,
} from "@/lib/content";
import { isPlaceholderText, resolveVideoSource } from "@/lib/media";

function VaultClipCard({
  clip,
  categoryTitle,
  comingSoonLabel,
  isPlaying,
  onStartPlay,
  onStopPlay,
}: {
  clip: VaultClipItem;
  categoryTitle: string;
  comingSoonLabel: string;
  isPlaying: boolean;
  onStartPlay: (id: string) => void;
  onStopPlay: () => void;
}) {
  const media = resolveVideoSource(clip.video);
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
    <article className="clip-card group flex flex-col overflow-hidden">
      {/* Clip header strip (compact on mobile so full card fits comfortably) */}
      <div className="flex items-center justify-between border-b border-[#D6FAFD]/12 bg-[#021E22]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] md:px-3.5 md:py-2">
        <div className="flex items-center gap-2 text-[#F1FDFF]/85">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPlaying ? "rec-dot bg-[#6EE0EC]" : "bg-[#0FC0D0]"
            }`}
          />
          <span>{clip.clipCode}</span>
        </div>
        <span className="truncate text-[#6EE0EC]/80">{categoryTitle}</span>
      </div>

      {/* Inline one-tap 9:16 player (matches BEST SHORT VIDEOS aspect-[4/5] height on mobile; desktop unchanged) */}
      <div
        className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden bg-[#011215]/90 md:aspect-auto md:h-[360px] lg:h-[390px]"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(2, 110, 120, 0.34) 0%, rgba(2, 30, 34, 0.94) 74%)",
        }}
      >
        {/* Ambient blurred poster fill behind centered 9:16 frame on mobile */}
        {media.poster && !posterFailed && (
          <img
            src={media.poster}
            alt=""
            aria-hidden="true"
            onError={() => setPosterFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-55 blur-2xl saturate-150 md:hidden"
            loading="lazy"
          />
        )}

        <div className="relative z-10 flex h-full aspect-[9/16] flex-col items-center justify-center overflow-hidden shadow-[0_0_28px_rgba(0,0,0,0.55)] md:w-full md:aspect-auto md:shadow-none">
        {isPlaying && hasVideo ? (
          <>
            <button
              type="button"
              onClick={onStopPlay}
              className="absolute top-2.5 right-2.5 z-30 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#D6FAFD]/35 bg-[#011316]/85 text-[#F1FDFF] backdrop-blur-md transition-colors hover:border-[#6EE0EC] hover:bg-[#0FC0D0] hover:text-[#011316]"
              aria-label={`Close ${clip.title}`}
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
                title={`${clip.title} video player`}
                className="h-full w-full border-0 bg-[#010d10]"
                allow="autoplay; encrypted-media; picture-in-picture"
              />
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={() => hasVideo && onStartPlay(clip.id)}
            disabled={!hasVideo}
            className={`relative flex h-full w-full items-center justify-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0FC0D0] ${
              hasVideo ? "cursor-pointer" : "cursor-default"
            }`}
            aria-label={`${hasVideo ? "Play" : "Unavailable"} ${clip.title}`}
          >
            {media.poster && !posterFailed ? (
              <img
                src={media.poster}
                alt={clip.title}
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

            {/* Format badge only (no Drive/R2 text) */}
            <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
              <span className="rounded border border-[#D6FAFD]/22 bg-[#011316]/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#D6FAFD]/90">
                9:16
              </span>
            </div>

            {hasVideo ? (
              <>
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#D6FAFD]/30 bg-[#011316]/75 text-[#F1FDFF] backdrop-blur-md transition-all duration-200 group-hover:border-[#6EE0EC] group-hover:bg-[#0FC0D0] group-hover:text-[#011316]"
                >
                  <Play className="ml-0.5 h-3 w-3 fill-current" />
                </span>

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
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6FAFD]/95">
                  {comingSoonLabel}
                </span>
              </div>
            )}

            {/* Duration (shown when populated) */}
            {!isPlaceholderText(clip.duration) && (
              <div className="absolute right-2.5 bottom-2.5 z-10 flex items-center gap-1 rounded bg-[#011316]/85 px-1.5 py-0.5 font-mono text-[9px] text-[#A6DCE3]">
                <Clock3 className="h-2.5 w-2.5" />
                <span>{clip.duration}</span>
              </div>
            )}
          </button>
        )}
        </div>
      </div>

      {/* Title only (compact bottom base on mobile) */}
      <div className="flex flex-1 items-center border-t border-[#D6FAFD]/12 px-3 py-2.5 md:p-3">
        <div className="text-sm font-bold leading-snug text-[#F1FDFF]">
          <PlaceholderText text={clip.title} />
        </div>
      </div>
    </article>
  );
}

function VaultCategorySection({
  category,
  alternateBg,
  comingSoonLabel,
  playingId,
  onStartPlay,
  onStopPlay,
}: {
  category: VaultCategory;
  alternateBg: boolean;
  comingSoonLabel: string;
  playingId: string | null;
  onStartPlay: (id: string) => void;
  onStopPlay: () => void;
}) {
  return (
    <section
      id={`cat-${category.slug}`}
      aria-label={category.title}
      className={`scroll-mt-[138px] border-t border-[#D6FAFD]/12 py-14 sm:scroll-mt-[154px] sm:py-20 lg:scroll-mt-[172px] ${
        alternateBg ? "bg-[#D6FAFD]/[0.015]" : ""
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-8 flex flex-col gap-3 border-b border-[#D6FAFD]/14 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1.5 font-mono text-[10px] font-black tracking-[0.24em] text-[#0FC0D0] sm:text-[11px]">
              {category.code}
            </p>
            <h2 className="font-display-cinema text-gloss-white text-[clamp(1.75rem,4.8vw,3.6rem)] font-black">
              {category.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-[#6EE0EC]/80">
            <span>9:16 VERTICAL // {String(category.items.length).padStart(2, "0")} CLIPS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {category.items.map((clip) => (
            <VaultClipCard
              key={clip.id}
              clip={clip}
              categoryTitle={category.title}
              comingSoonLabel={comingSoonLabel}
              isPlaying={playingId === clip.id}
              onStartPlay={onStartPlay}
              onStopPlay={onStopPlay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function MoreShortsVault() {
  const { meta, work } = SITE_CONTENT;
  const { vault } = work;
  const categories = vault.categories;

  const [activeSlug, setActiveSlug] = useState<string>(categories[0]?.slug ?? "");
  const [showBackTop, setShowBackTop] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const navPillRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Start at top on browser refresh
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const navEntry = performance.getEntriesByType?.("navigation")?.[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navEntry?.type === "reload" || !window.location.hash) {
      window.scrollTo(0, 0);
      setActiveSlug(categories[0]?.slug ?? "");
    }
  }, [categories]);

  // Track currently visible category section for floating navbar highlight
  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(`cat-${c.slug}`))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const slug = visible[0].target.id.replace(/^cat-/, "");
          setActiveSlug(slug);
        }
      },
      {
        rootMargin: "-26% 0px -58% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [categories]);

  // Keep active pill centered inside horizontal mobile bar
  useEffect(() => {
    const pill = navPillRefs.current[activeSlug];
    if (!pill) return;
    pill.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeSlug]);

  // Toggle back-to-top floating button
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Fixed top brand bar */}
      <header className="fixed top-0 right-0 left-0 z-45 border-b border-[#D6FAFD]/16 bg-gradient-to-b from-[#D6FAFD]/[0.09] via-[#021E22]/74 to-[#011316]/84 shadow-[0_10px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl backdrop-saturate-180">
        <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-14 sm:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-[8px] whitespace-nowrap transition-opacity hover:opacity-90 sm:gap-[10px]"
          >
            <BrandLogo
              className="h-[32px] w-[32px] sm:h-10 sm:w-10"
              borderWidth={3}
            />
            <span className="font-display-cinema truncate text-[12px] font-black leading-none tracking-[-0.01em] text-[#F1FDFF] sm:text-base lg:text-lg">
              SUHAIL EDITZZZ
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-full border border-[#D6FAFD]/18 bg-[#011316]/65 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#6EE0EC] sm:inline-flex">
              {categories.length} CATEGORIES
            </span>
            <Link
              href="/#contact"
              className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F1FDFF] transition-all hover:border-[#6EE0EC]/55 sm:px-4 sm:text-[11px]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#0FC0D0]" />
              <span>Back</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Floating Category Navbar */}
      <nav
        aria-label="Short video categories"
        className="pointer-events-none fixed top-[58px] right-0 left-0 z-40 px-3 sm:top-[66px] sm:px-8"
      >
        <div className="mx-auto flex max-w-[1440px] justify-center">
          <div className="liquid-glass-pill pointer-events-auto w-full max-w-full rounded-2xl px-2 py-2 lg:w-auto lg:rounded-full lg:px-3.5 lg:py-2">
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:justify-center lg:overflow-visible">
              {categories.map((cat) => {
                const isActive = activeSlug === cat.slug;
                return (
                  <a
                    key={cat.slug}
                    ref={(el) => {
                      navPillRefs.current[cat.slug] = el;
                    }}
                    href={`#cat-${cat.slug}`}
                    onClick={() => setActiveSlug(cat.slug)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-all sm:text-[11px] ${
                      isActive
                        ? "bg-[#0FC0D0] text-[#011316] shadow-[0_0_20px_rgba(15,192,208,0.52)]"
                        : "text-[#A6DCE3] hover:bg-[#D6FAFD]/14 hover:text-[#F1FDFF]"
                    }`}
                  >
                    {cat.title}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main id="vault-top" className="relative z-10">
        {/* Vault Intro */}
        <section className="pt-[134px] pb-10 sm:pt-[152px] sm:pb-14 lg:pt-[186px]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
            <p className="mb-2 font-mono text-[10px] font-black uppercase tracking-[0.24em] text-[#0FC0D0] sm:text-[11px]">
              {vault.eyebrow}
            </p>
            <h1 className="font-display-cinema text-gloss-white text-[clamp(2.2rem,6.5vw,5rem)] font-black leading-[0.88] tracking-[-0.03em]">
              {vault.heading}
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm font-bold leading-relaxed text-[#A6DCE3] sm:text-base">
              {vault.subheading}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D6FAFD]/85">
              <span className="rounded-full border border-[#D6FAFD]/18 bg-[#021E22]/75 px-3.5 py-1.5">
                {categories.length} Categories
              </span>
              <span className="rounded-full border border-[#D6FAFD]/18 bg-[#021E22]/75 px-3.5 py-1.5">
                9:16 Vertical Format
              </span>
              <span className="rounded-full border border-[#0FC0D0]/40 bg-[#026E78]/20 px-3.5 py-1.5 text-[#6EE0EC]">
                Tap to Play Inline
              </span>
            </div>
          </div>
        </section>

        {/* 11 Separate Category Sections */}
        {categories.map((category, idx) => (
          <VaultCategorySection
            key={category.slug}
            category={category}
            alternateBg={idx % 2 === 0}
            comingSoonLabel={work.comingSoonLabel}
            playingId={playingId}
            onStartPlay={setPlayingId}
            onStopPlay={() => setPlayingId(null)}
          />
        ))}

        {/* Footer */}
        <footer className="border-t border-[#D6FAFD]/14 py-8">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C9BA3] sm:flex-row sm:items-center sm:px-10 lg:px-14">
            <span>{meta.copyright}</span>
            <Link
              href="/"
              className="text-[#6EE0EC] transition-colors hover:text-[#0FC0D0]"
            >
              RETURN TO MAIN PORTFOLIO
            </Link>
          </div>
        </footer>
      </main>

      {/* Floating Back-to-Top button */}
      {showBackTop && (
        <a
          href="#vault-top"
          aria-label="Back to top"
          className="liquid-glass-pill fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#F1FDFF] transition-transform hover:scale-105 hover:border-[#0FC0D0] sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="h-4 w-4 text-[#0FC0D0]" />
        </a>
      )}
    </>
  );
}
