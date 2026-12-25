"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Clock3,
  Cloud,
  Film,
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

interface SelectedVaultClip {
  categoryTitle: string;
  r2Folder: string;
  clip: VaultClipItem;
}

function VaultClipCard({
  clip,
  categoryTitle,
  comingSoonLabel,
  onSelect,
}: {
  clip: VaultClipItem;
  categoryTitle: string;
  comingSoonLabel: string;
  onSelect: () => void;
}) {
  const media = resolveVideoSource(clip.video);
  const hasVideo = media.kind !== "empty";
  const [posterFailed, setPosterFailed] = useState(false);

  return (
    <article className="clip-card group flex flex-col overflow-hidden">
      {/* Clip header strip */}
      <div className="flex items-center justify-between border-b border-[#D9FAF6]/12 bg-[#062C30]/75 px-3.5 py-2.5 font-mono text-[10px] tracking-[0.14em]">
        <div className="flex items-center gap-2 text-[#f0fdfb]/85">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2ED4C7]" />
          <span>{clip.clipCode}</span>
        </div>
        <span className="truncate text-[#82ECE4]/80">{categoryTitle}</span>
      </div>

      {/* Full-bleed 9:16 vertical viewport (zero empty side gutters) */}
      <button
        type="button"
        onClick={onSelect}
        className="relative flex w-full cursor-pointer items-center justify-center overflow-hidden bg-[#03181b]/90 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2ED4C7]"
        aria-label={`${hasVideo ? "Play" : "Preview"} ${clip.clipCode} in ${categoryTitle}`}
      >
        <div
          className="relative flex aspect-[9/16] w-full flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(15, 163, 168, 0.34) 0%, rgba(6, 44, 48, 0.94) 74%)",
          }}
        >
          {clip.video.poster && !posterFailed ? (
            <img
              src={clip.video.poster}
              alt={clip.title}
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

          {/* Format badges */}
          <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
            <span className="rounded border border-[#D9FAF6]/22 bg-[#041d20]/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#D9FAF6]/90">
              9:16
            </span>
            <span className="rounded border border-[#D9FAF6]/16 bg-[#041d20]/85 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#82ECE4]/90">
              {clip.video.type === "mp4" ? "R2" : clip.video.type}
            </span>
          </div>

          {hasVideo ? (
            <>
              {/* Subtle corner play indicator */}
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#D9FAF6]/30 bg-[#041d20]/75 text-[#f0fdfb] backdrop-blur-md transition-all duration-200 group-hover:border-[#82ECE4] group-hover:bg-[#2ED4C7] group-hover:text-[#041d20]"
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
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D9FAF6]/95">
                {comingSoonLabel}
              </span>
            </div>
          )}

          {/* Duration (shown when populated) */}
          {!isPlaceholderText(clip.duration) && (
            <div className="absolute right-2.5 bottom-2.5 z-10 flex items-center gap-1 rounded bg-[#041d20]/85 px-1.5 py-0.5 font-mono text-[9px] text-[#bceae5]">
              <Clock3 className="h-2.5 w-2.5" />
              <span>{clip.duration}</span>
            </div>
          )}
        </div>
      </button>

      {/* Metadata */}
      <div className="flex flex-1 flex-col gap-2.5 border-t border-[#D9FAF6]/12 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#82ECE4]/80">
            Title
          </span>
          <div className="text-right text-sm font-medium text-[#f0fdfb]">
            <PlaceholderText text={clip.title} />
          </div>
        </div>
        {!isPlaceholderText(clip.client) && (
          <div className="flex items-center justify-between gap-2 border-t border-[#D9FAF6]/10 pt-2.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#82ECE4]/80">
              Client
            </span>
            <PlaceholderText text={clip.client} className="text-[11px]" />
          </div>
        )}
      </div>
    </article>
  );
}

function VaultCategorySection({
  category,
  alternateBg,
  comingSoonLabel,
  onSelectClip,
}: {
  category: VaultCategory;
  alternateBg: boolean;
  comingSoonLabel: string;
  onSelectClip: (clip: VaultClipItem) => void;
}) {
  return (
    <section
      id={`cat-${category.slug}`}
      aria-label={category.title}
      className={`scroll-mt-[138px] border-t border-[#D9FAF6]/12 py-14 sm:scroll-mt-[154px] sm:py-20 lg:scroll-mt-[172px] ${
        alternateBg ? "bg-[#D9FAF6]/[0.015]" : ""
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-8 flex flex-col gap-3 border-b border-[#D9FAF6]/14 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]">
              {category.code}
            </p>
            <h2 className="font-display-cinema text-gloss-white text-[clamp(1.75rem,4.8vw,3.6rem)] font-extrabold">
              {category.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-[#82ECE4]/80">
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
              onSelect={() => onSelectClip(clip)}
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
  const [selected, setSelected] = useState<SelectedVaultClip | null>(null);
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

  // Lock body scroll & Esc close when modal open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const resolvedSelected = selected ? resolveVideoSource(selected.clip.video) : null;

  return (
    <>
      {/* Fixed top brand bar */}
      <header className="fixed top-0 right-0 left-0 z-45 border-b border-[#D9FAF6]/16 bg-gradient-to-b from-[#D9FAF6]/[0.09] via-[#062C30]/74 to-[#041d20]/84 shadow-[0_10px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl backdrop-saturate-180">
        <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-14 sm:px-8">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-[8px] whitespace-nowrap transition-opacity hover:opacity-90 sm:gap-[10px]"
          >
            <BrandLogo
              className="h-[32px] w-[32px] sm:h-10 sm:w-10"
              borderWidth={3}
            />
            <span className="font-display-cinema truncate text-[12px] font-extrabold leading-none tracking-[-0.01em] text-[#f0fdfb] sm:text-base lg:text-lg">
              {meta.brand}
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-full border border-[#D9FAF6]/18 bg-[#041d20]/65 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#82ECE4] sm:inline-flex">
              {categories.length} CATEGORIES
            </span>
            <Link
              href="/#short-videos"
              className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0fdfb] transition-all hover:border-[#82ECE4]/55 sm:px-4 sm:text-[11px]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#2ED4C7]" />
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
                        ? "bg-[#2ED4C7] text-[#041d20] shadow-[0_0_20px_rgba(46,212,199,0.52)]"
                        : "text-[#bceae5] hover:bg-[#D9FAF6]/14 hover:text-[#f0fdfb]"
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
            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]">
              {vault.eyebrow}
            </p>
            <h1 className="font-display-cinema text-gloss-white text-[clamp(2.2rem,6.5vw,5rem)] font-extrabold leading-[0.88] tracking-[-0.03em]">
              {vault.heading}
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm font-medium leading-relaxed text-[#bceae5] sm:text-base">
              {vault.subheading}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D9FAF6]/85">
              <span className="rounded-full border border-[#D9FAF6]/18 bg-[#062C30]/75 px-3.5 py-1.5">
                {categories.length} Categories
              </span>
              <span className="rounded-full border border-[#D9FAF6]/18 bg-[#062C30]/75 px-3.5 py-1.5">
                9:16 Vertical Format
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2ED4C7]/40 bg-[#0FA3A8]/20 px-3.5 py-1.5 text-[#82ECE4]">
                <Cloud className="h-3 w-3" />
                <span>Google Drive • On-Demand</span>
              </span>
            </div>
          </div>
        </section>

        {/* 13 Separate Category Sections */}
        {categories.map((category, idx) => (
          <VaultCategorySection
            key={category.slug}
            category={category}
            alternateBg={idx % 2 === 0}
            comingSoonLabel={work.comingSoonLabel}
            onSelectClip={(clip) =>
              setSelected({
                categoryTitle: category.title,
                r2Folder: category.r2Folder,
                clip,
              })
            }
          />
        ))}

        {/* Footer */}
        <footer className="border-t border-[#D9FAF6]/14 py-8">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7fb8b3] sm:flex-row sm:items-center sm:px-10 lg:px-14">
            <span>{meta.copyright}</span>
            <Link
              href="/"
              className="text-[#82ECE4] transition-colors hover:text-[#2ED4C7]"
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
          className="liquid-glass-pill fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#f0fdfb] transition-transform hover:scale-105 hover:border-[#2ED4C7] sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="h-4 w-4 text-[#2ED4C7]" />
        </a>
      )}

      {/* Click-to-load 9:16 Video Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#021214]/86 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${selected.clip.clipCode}`}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#D9FAF6]/24 bg-[#062C30]/88 shadow-[inset_0_1px_0_rgba(217,250,246,0.38),0_30px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl backdrop-saturate-180"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal top bar */}
            <div className="flex items-center justify-between border-b border-[#D9FAF6]/14 bg-[#041d20]/85 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#f0fdfb]">
                <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#2ED4C7]" />
                <span>{selected.clip.clipCode}</span>
                <span className="text-[#7fb8b3]">/</span>
                <span className="text-[#82ECE4]">{selected.categoryTitle}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9FAF6]/18 text-[#bceae5] transition-colors hover:border-[#2ED4C7] hover:text-[#f0fdfb]"
                aria-label="Close video preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 9:16 Viewport */}
            <div className="relative mx-auto aspect-[9/16] max-h-[70vh] w-full bg-[#021214]">
              {resolvedSelected?.kind === "mp4" && resolvedSelected.url && (
                <video
                  src={resolvedSelected.url}
                  poster={selected.clip.video.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              )}

              {resolvedSelected?.kind === "iframe" && resolvedSelected.url && (
                <iframe
                  src={resolvedSelected.url}
                  title={`${selected.clip.title} video player`}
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
                    <p className="font-display-cinema text-2xl tracking-[0.04em] text-[#f0fdfb]">
                      {work.comingSoonLabel}
                    </p>
                    <p className="mx-auto max-w-xs text-sm text-[#bceae5]">
                      {vault.comingSoonHint}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D9FAF6]/16 bg-[#062C30] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#f2c97d]">
                    <Cloud className="h-3 w-3" />
                    <span>R2 Folder: {selected.r2Folder}/</span>
                  </div>
                </div>
              )}
            </div>

            {/* Modal footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D9FAF6]/14 bg-[#041d20]/90 px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center gap-2.5">
                <PlaceholderText text={selected.clip.title} />
                {!isPlaceholderText(selected.clip.client) && (
                  <PlaceholderText text={selected.clip.client} className="text-[11px]" />
                )}
              </div>
              {!isPlaceholderText(selected.clip.duration) && (
                <PlaceholderText text={selected.clip.duration} className="text-[10px]" />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
